/* Our Impact: public reporting display only.
   It loads a curated, publication-approved JSON file. No access to
   Salesforce, SharePoint, credentials, or internal databases.
*/
(function(){
  "use strict";
  const script=document.currentScript;
  const dataURL=new URL("data/impact-monthly.json",script.src);
  const METRIC_IDS=[
    "unique_people_served",
    "nights_of_shelter",
    "meals_served",
    "stable_housing",
    "case_management",
    "income_or_benefits"
  ];
  const fmt=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
  const nodes=Array.from(document.querySelectorAll("[data-kpi]"));
  const status=document.getElementById("ip-monthly-status");
  const period=document.getElementById("ip-monthly-period");
  const published=document.getElementById("ip-monthly-published");
  const ymd=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v+"T12:00:00Z"));
  const nonneg=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&Number.isInteger(v);
  const pending=message=>{
    if(status)status.textContent=message;
    if(period)period.textContent="Monthly reporting pending";
    if(published)published.textContent="No monthly release has been published.";
    nodes.forEach(card=>{
      const value=card.querySelector(".ip-monthly-value");
      const ytd=card.querySelector(".ip-monthly-ytd");
      if(value)value.textContent="—";
      if(ytd)ytd.textContent="Awaiting a reviewed monthly release";
    });
  };
  const dateLabel=v=>new Date(v+"T12:00:00Z").toLocaleDateString("en-US",{timeZone:"UTC",month:"long",day:"numeric",year:"numeric"});
  const show=data=>{
    if(data?.schema_version!==1||data.publication_status!=="published"){
      pending("Our monthly public KPI dashboard is being prepared. The annual results elsewhere on this page are verified FY2026 figures; they are not monthly totals.");
      return;
    }
    if(typeof data.reporting_month!=="string"||!/^[A-Za-z]+ \d{4}$/.test(data.reporting_month)||
       !ymd(data.period_start)||!ymd(data.period_end)||!ymd(data.published_at)||
       data.period_start>data.period_end||!data.metrics||typeof data.metrics!=="object"||Array.isArray(data.metrics)){
      pending("Monthly reporting is temporarily unavailable while the latest release is reviewed.");
      return;
    }
    if(!METRIC_IDS.some(id=>nonneg(data.metrics[id]?.month))){
      pending("No approved monthly metrics are available for this reporting period.");
      return;
    }
    period.textContent=data.reporting_month;
    published.textContent="Published "+dateLabel(data.published_at)+".";
    nodes.forEach(card=>{
      const id=card.getAttribute("data-kpi");
      const m=data.metrics[id];
      const value=card.querySelector(".ip-monthly-value");
      const fytd=card.querySelector(".ip-monthly-ytd");
      if(!METRIC_IDS.includes(id)||!nonneg(m?.month)){
        if(value)value.textContent="—";
        if(fytd)fytd.textContent="Not reported for this month";
        return;
      }
      if(value)value.textContent=fmt.format(m.month);
      if(fytd)fytd.textContent=nonneg(m.fytd)
        ?"Fiscal YTD: "+fmt.format(m.fytd)
        :"Monthly figure";
    });
    status.textContent="These are reviewed monthly operational figures. Fiscal year-to-date figures, when shown, are independently reported; they are not necessarily sums of monthly totals.";
  };
  pending("Monthly KPI reporting will appear here after the first reviewed release.");
  fetch(dataURL,{cache:"no-store"})
    .then(response=>{if(!response.ok)throw new Error("KPI data unavailable");return response.json()})
    .then(show)
    .catch(()=>pending("Monthly reporting is temporarily unavailable. The FY2026 annual figures on this page remain available."));
})();
