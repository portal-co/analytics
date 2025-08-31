!(function () {
  var e = window.document.currentScript,
    r = new URL(e.src).origin;
  var p = JSON.parse.bind(JSON);
  var d = decodeURIComponent,
    u = encodeURIComponent,
    r = JSON.stringify.bind(JSON),
    x = XMLHttpRequest,
    o = x.prototype.open.call.bind(x.prototype.open),
    s = x.prototype.send.call.bind(x.prototype.send),
    H = x.prototype.setRequestHeader.call.bind(x.prototype.setRequestHeader),
    R = Object.getOwnPropertyDescriptor(x.prototype, "onreadystatechange"),
    S = Object.getOwnPropertyDescriptor(x.prototype, "readyState"),
    h = Object.getOwnPropertyDescriptor(Location.prototype, "href").get.bind(
      location,
      location
    ),
    f = Object.getOwnPropertyDescriptor(Document.prototype, "referrer"),
    W = Object.getOwnPropertyDescriptor(Window.prototype, "innerWidth"),
    N = Object.getOwnPropertyDescriptor(
      Location.prototype,
      "hostname"
    ).get.bind(location, location),
    P = Object.getOwnPropertyDescriptor(
      Location.prototype,
      "protocol"
    ).get.bind(location, location),
    k = Object.getOwnPropertyDescriptor(Document.prototype, "cookie"),
    A = Function.prototype.apply.call.bind(Function.prototype.apply),
    L = [].slice.call.bind([].slice),
    I = [].shift.call.bind([].shift);
  if (f) f.get = f.get.bind(document, document);
  function o(e) {
    console.warn("[Plausible] Ignoring event because " + e);
  }
  function a() {
    var e,
      i,
      n,
      t = p(
        ((t = "plausible_user"),
        (t = k
          .get(document)
          .match(
            new RegExp(
              "(?:^|; )" +
                t.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, "\\$1") +
                "=([^;]*)"
            )
          ))
          ? d(t[1])
          : null)
      );
    return t
      ? {
          initial_referrer: t.initial_referrer && d(t.initial_referrer),
          initial_source: t.initial_source && d(t.initial_source),
        }
      : ((t = {
          initial_referrer: window.document.referrer || null,
          initial_source: getSourceFromQueryParam(),
        }),
        (e = "plausible_user"),
        (i = r({
          initial_referrer: t.initial_referrer && u(t.initial_referrer),
          initial_source: t.initial_source && u(t.initial_source),
        })),
        (n = new Date()).setTime(n.getTime() + 94608e6),
        (n = "; expires=" + n.toUTCString()),
        k.set(document, e + "=" + (i || "") + n + "; samesite=strict; path=/"),
        t);
  }
  function i(e, i) {
    var n, t;
    return /^localhost$|^127(?:\.[0-9]+){0,2}\.[0-9]+$|^(?:0*\:)*?:?0*1$/.test(
      N()
    ) || "file:" === P()
      ? o("website is running locally")
      : "prerender" === window.document.visibilityState
      ? o("document is prerendering")
      : (((n = c.trackAcquisition ? a() : {}).n = e),
        (n.u = h()),
        (n.d = c.domain),
        (n.r = f ? f.get() : null),
        (n.w = W.get(window)),
        o((t = new x()), "POST", r + "/api/event", !0),
        H(t, "Content-Type", "text/plain"),
        s(t, r(n)),
        void R.set(t, function () {
          S.get(t) == x.DONE && i && i.callback && i.callback();
        }));
  }
  function n(e) {
    i("pageview", e);
  }
  try {
    var c = { domain: N() },
      t = {
        page: n,
        trigger: i,
        trackPushState: function () {
          var e,
            i = window.history;
          i.pushState &&
            ((e = i.pushState),
            (i.pushState = function () {
              e.apply(this, arguments), n();
            })),
            window.addEventListener("popstate", n);
        },
        configure: function (e, i) {
          c[e] = i;
        },
      },
      l = window.plausible.q || [];
    window.plausible = function () {
      var e = L(arguments),
        i = I(e);
      A(t[i], this, e);
    };
    for (var s = 0; s < l.length; s++) A(window.plausible, this, l[s]);
  } catch (e) {
    new Image().src = r + "/api/error?message=" + u(e.message);
  }
})();
