/* Bible Story Now · site.js */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const SUPABASE_URL = "https://hrpmoshviubjrudawuuk.supabase.co";
  const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhycG1vc2h2aXVianJ1ZGF3dXVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE3MzI0NjQsImV4cCI6MjEwNzMwODQ2NH0.pisM_KONfbdItBFMAbkLc8rIx2RVpZDnnQ3F5ZAdr1M";

  const nav = $("#nav");
  const onNav = () => {
    if (!nav) return;
    nav.classList.toggle("solid", scrollY > 8);
  };

  /* Hero entrance */
  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });

  /* Scroll reveals — once */
  if (!reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    $$(".rv, .rvc").forEach((el) => io.observe(el));
  } else {
    $$(".rv, .rvc").forEach((el) => el.classList.add("in"));
  }

  /* Nav solid on scroll */
  let ticking = false;
  const frame = () => {
    ticking = false;
    onNav();
  };
  const req = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(frame);
    }
  };
  addEventListener("scroll", req, { passive: true });
  onNav();

  /* Waitlist */
  const form = $("#waitlistForm");
  const emailInput = $("#waitlistEmail");
  const submitBtn = $("#waitlistSubmit");
  const msg = $("#waitlistMsg");

  const setMsg = (text, kind) => {
    if (!msg) return;
    msg.textContent = text;
    msg.classList.toggle("is-ok", kind === "ok");
    msg.classList.toggle("is-err", kind === "err");
  };

  const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (form && emailInput && submitBtn) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = String(emailInput.value || "")
        .trim()
        .toLowerCase();

      if (!isEmail(email)) {
        setMsg("Enter a valid email address.", "err");
        emailInput.focus();
        return;
      }

      submitBtn.disabled = true;
      setMsg("Joining…", null);

      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/bsn_waitlist`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({ email, source: "site" }),
        });

        if (res.ok || res.status === 201) {
          setMsg("You’re on the list. We’ll email you when Android opens.", "ok");
          form.reset();
          return;
        }

        let detail = "";
        try {
          const body = await res.json();
          detail = body?.code || body?.message || "";
        } catch (_) {
          /* ignore */
        }

        if (res.status === 409 || detail === "23505") {
          setMsg("You’re already on the waitlist with this email.", "ok");
          form.reset();
          return;
        }

        setMsg("Something went wrong. Try again in a moment.", "err");
      } catch (_) {
        setMsg("Network error. Check your connection and try again.", "err");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
