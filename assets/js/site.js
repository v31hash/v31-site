/* Venture31 site script: menu, choice buttons, billing toggle and WHMCS links. */

/* ---- WHMCS settings: change these to match your WHMCS install ----------------
   Product IDs: WHMCS > System Settings > Products/Services > edit a product;
   the ID is in the address bar (id=...).
   Department IDs: WHMCS > System Settings > Support Departments > edit one;
   the ID is in the address bar (id=...). */
var V31_WHMCS = {
  base: '/billing/',
  plans: { start: 12, grow: 13, scale: 14 },
  departments: { tech: 1, billing: 2, sales: 3 }
};

(function () {
  'use strict';

  /* Year in the footer */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Mobile menu */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* WHMCS links: plan order buttons and ticket buttons */
  var cycle = 'monthly';
  function planLinks() {
    document.querySelectorAll('a[data-plan]').forEach(function (a) {
      var pid = V31_WHMCS.plans[a.getAttribute('data-plan')];
      a.href = V31_WHMCS.base + 'cart.php?a=add&pid=' + pid + '&billingcycle=' + (cycle === 'yearly' ? 'annually' : 'monthly');
    });
  }
  planLinks();
  document.querySelectorAll('a[data-dept]').forEach(function (a) {
    var id = V31_WHMCS.departments[a.getAttribute('data-dept')];
    a.href = V31_WHMCS.base + 'submitticket.php?step=2&deptid=' + id;
  });

  /* Choice buttons: data-group + data-value set state;
     panels with data-when="group=value;group=value" show when all match. */
  var state = {};
  document.querySelectorAll('.choice[data-group][aria-pressed="true"]').forEach(function (b) {
    state[b.getAttribute('data-group')] = b.getAttribute('data-value');
  });

  function render() {
    document.querySelectorAll('.choice[data-group]').forEach(function (b) {
      var on = state[b.getAttribute('data-group')] === b.getAttribute('data-value');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-when]').forEach(function (el) {
      var show = el.getAttribute('data-when').split(';').every(function (rule) {
        var kv = rule.split('=');
        return state[kv[0]] === kv[1];
      });
      el.hidden = !show;
    });
    if (state.billing) {
      cycle = state.billing;
      document.querySelectorAll('[data-billing-text]').forEach(function (el) {
        el.textContent = el.getAttribute('data-' + cycle);
      });
      planLinks();
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('.choice[data-group]');
    if (!b) return;
    state[b.getAttribute('data-group')] = b.getAttribute('data-value');
    render();
  });

  render();

  /* Domain search: accept "yourbusiness" or "yourbusiness.com" */
  document.querySelectorAll('form[action$="cart.php"] input[name="query"]').forEach(function (input) {
    input.form.addEventListener('submit', function () {
      input.value = input.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
    });
  });
})();
