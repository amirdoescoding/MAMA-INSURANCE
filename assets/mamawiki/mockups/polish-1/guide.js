// Mockup 3: desktop guide. Steps as drawing (40%) beside text (60%), text capped ~62ch. Header stays 720 px.
__css('mk-guide', `
  @media (min-width: 1024px) {
    html body .guide { max-width: 1040px !important; }
    html body .guide > .top, html body .guide > section, html body .guide > aside, html body .guide > .warn, html body .guide > .pro { max-width: 720px; }
    html body .steps { gap: 40px !important; }
    html body .step { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); column-gap: 40px; align-items: center; }
    html body .step .art { grid-row: span 2; }
    html body .step .row { align-self: end; max-width: 62ch; font-size: 1.125rem; line-height: 1.6; }
    html body .step .mia { align-self: start; max-width: 62ch; }
    html body .step:not(:has(.mia)) .art { grid-row: auto; }
    html body .step:not(:has(.mia)) .row { align-self: center; }
  }
`);
'ok'
