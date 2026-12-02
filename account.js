(() => {
  const waitForClerk = () => new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      if (window.Clerk) return resolve(window.Clerk);
      if (Date.now() - started > 15000) return reject(new Error("Clerk did not load. Check the Clerk script tags and allowed domains."));
      setTimeout(check, 100);
    };
    check();
  });

  async function waitForClerkUI() {
    const started = Date.now();
    while (!window.__internal_ClerkUICtor) {
      if (Date.now() - started > 12000) {
        throw new Error("Clerk's sign-up/sign-in UI bundle did not load. Safari may be blocking the Clerk UI script.");
      }
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return window.__internal_ClerkUICtor;
  }

  async function start() {
    const authRootAtStart = document.getElementById("account-auth-root");
    if (authRootAtStart) authRootAtStart.textContent = "Loading account...";
    try {
      const Clerk = await waitForClerk();
      const ClerkUI = await waitForClerkUI();
      await Clerk.load({ ui: { ClerkUI } });

      const accountLinks = document.querySelectorAll(".account-link, .account-home");
      const userButtons = document.querySelectorAll(".account-user-button");
      const authRoot = document.getElementById("account-auth-root");
      const profile = document.getElementById("account-profile");
      const authError = document.getElementById("account-error");
      const nameForm = document.getElementById("display-name-form");
      const nameInput = document.getElementById("display-name");
      const nameStatus = document.getElementById("display-name-status");
      let mountedUserButtons = new WeakSet();
      let mountedAuthMode = null;
      const accountPath = window.location.pathname;
      const signInUrl = accountPath + "#/sign-in";
      const signUpUrl = accountPath + "#/sign-up";

      function mountAuthForCurrentRoute() {
        if (!authRoot || Clerk.user) return;
        const wantsSignUp = window.location.hash.startsWith("#/sign-up");
        const mode = wantsSignUp ? "sign-up" : "sign-in";
        if (mountedAuthMode === mode) return;
        if (mountedAuthMode === "sign-up") Clerk.unmountSignUp(authRoot);
        if (mountedAuthMode === "sign-in") Clerk.unmountSignIn(authRoot);
        authRoot.replaceChildren();
        const redirectUrl = new URL("games.html", window.location.href).href;
        if (wantsSignUp) {
          Clerk.mountSignUp(authRoot, {
            routing: "hash",
            signInUrl,
            signInFallbackRedirectUrl: signInUrl,
            fallbackRedirectUrl: redirectUrl,
            forceRedirectUrl: redirectUrl
          });
        } else {
          Clerk.mountSignIn(authRoot, {
            routing: "hash",
            signUpUrl,
            signUpFallbackRedirectUrl: signUpUrl,
            fallbackRedirectUrl: redirectUrl,
            forceRedirectUrl: redirectUrl
          });
        }
        mountedAuthMode = mode;
      }

      function showUser(user) {
        accountLinks.forEach(el => el.style.display = user ? "none" : "");
        userButtons.forEach(el => {
          el.style.display = user ? "block" : "none";
          if (user && !mountedUserButtons.has(el)) {
            Clerk.mountUserButton(el);
            mountedUserButtons.add(el);
          }
        });

        if (!authRoot) return;
        if (user) {
          authRoot.hidden = true;
          if (profile) profile.hidden = false;
          const username = user.username ? "@" + user.username : "your account";
          const status = document.getElementById("account-status");
          if (status) status.textContent = "Signed in as " + username;
          if (nameInput && document.activeElement !== nameInput) {
            nameInput.value = (user.unsafeMetadata && user.unsafeMetadata.displayName) || user.username || "";
          }
        } else {
          if (profile) profile.hidden = true;
          authRoot.hidden = false;
          mountAuthForCurrentRoute();
        }
      }

      Clerk.addListener(({ user }) => showUser(user));
      window.addEventListener("hashchange", mountAuthForCurrentRoute);
      showUser(Clerk.user);

      if (nameForm) {
        nameForm.addEventListener("submit", async event => {
          event.preventDefault();
          if (!Clerk.user || !nameInput) return;
          const displayName = nameInput.value.trim();
          if (!displayName || displayName.length > 32) {
            if (nameStatus) nameStatus.textContent = "Enter a display name between 1 and 32 characters.";
            return;
          }
          const save = nameForm.querySelector("button");
          if (save) { save.disabled = true; save.textContent = "Saving..."; }
          try {
            await Clerk.user.updateMetadata({ unsafeMetadata: { displayName } });
            if (nameStatus) nameStatus.textContent = "Display name saved.";
          } catch (error) {
            if (nameStatus) nameStatus.textContent = error?.errors?.[0]?.longMessage || "Couldn't save your display name. Try again.";
          } finally {
            if (save) { save.disabled = false; save.textContent = "Save display name"; }
          }
        });
      }
    } catch (error) {
      console.error("Account system error:", error);
      const authRoot = document.getElementById("account-auth-root");
      if (authRoot) {
        const message = error?.message || "Unknown loading error.";
        authRoot.textContent = "Account form couldn't load: " + message + " Try refreshing the page. If it keeps happening, check Safari content blockers for this site.";
        authRoot.style.display = "block";
        authRoot.style.minHeight = "100px";
        authRoot.style.alignItems = "center";
        authRoot.style.padding = "16px";
        authRoot.style.color = "var(--muted)";
        authRoot.style.fontSize = "13px";
        authRoot.style.lineHeight = "1.5";
      }
    }
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();