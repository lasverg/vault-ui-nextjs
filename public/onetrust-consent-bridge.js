(function(){
  try {
    var script = document.currentScript;
    var categoryIds = {
      ads: (script && script.dataset && script.dataset.catAds) || 'C0004',
      analytics: (script && script.dataset && script.dataset.catAnalytics) || 'C0002',
      functional: (script && script.dataset && script.dataset.catFunctional) || 'C0003',
      personalization: (script && script.dataset && script.dataset.catPersonalization) || 'C0005'
    };

    function getGroupMap() {
      if (!window.Optanon || !window.Optanon.GetDomainData) return {};
      var groups = window.Optanon.GetDomainData().Groups || [];
      var map = {};
      for (var i = 0; i < groups.length; i++) {
        var g = groups[i];
        map[g.CustomGroupId] = g;
      }
      return map;
    }

    function allowed(id) {
      var groupMap = getGroupMap();
      var group = groupMap[id];
      return !!(group && group.IsConsentGiven);
    }

    function syncConsent() {
      if (typeof gtag !== 'function') return;
      gtag('consent', 'update', {
        ad_storage: allowed(categoryIds.ads) ? 'granted' : 'denied',
        ad_user_data: allowed(categoryIds.ads) ? 'granted' : 'denied',
        ad_personalization: allowed(categoryIds.ads) ? 'granted' : 'denied',
        analytics_storage: allowed(categoryIds.analytics) ? 'granted' : 'denied',
        functionality_storage: allowed(categoryIds.functional) ? 'granted' : 'denied',
        personalization_storage: allowed(categoryIds.personalization) ? 'granted' : 'denied',
        security_storage: 'granted'
      });
    }

    window.OptanonWrapper = function() {
      syncConsent();
    };

    document.addEventListener('OptanonConsentChanged', syncConsent);
    document.addEventListener('OneTrustGroupsUpdated', syncConsent);
  } catch (e) {
    void e;
  }
})();
