(function () {
  const DATA = window.MARKET_DATA;
  if (!DATA) {
    alert("data.js 데이터를 불러오지 못했습니다.");
    return;
  }

  const POPULAR_STOCKS = ["NVDA", "AAPL", "MSFT", "TSLA", "SP500", "SAMSUNG"];
  const GROUP_ORDER = ["bigtech", "tech", "brand", "finance", "index", "korea"];

  const ASSET_START_NOTES = {
    META: {
      ko: "메타(구 페이스북)는 2012년 5월 NASDAQ에 상장되어, 상장 이전 기간은 선택할 수 없습니다.",
      en: "Meta (formerly Facebook) went public on NASDAQ in May 2012; earlier dates are disabled.",
    },
    BTC: {
      ko: "비트코인은 2009년 탄생했으나, Yahoo Finance 공식 월별 시세는 2014년 9월부터 제공되어 이전 기간은 비활성화했습니다.",
      en: "Bitcoin launched in 2009, but Yahoo Finance official monthly pricing begins Sep 2014; earlier dates are disabled.",
    },
    ETH: {
      ko: "이더리움은 2015년 출시되었으나, Yahoo Finance 공식 월별 시세는 2017년 11월부터 제공되어 이전 기간은 비활성화했습니다.",
      en: "Ethereum launched in 2015, but Yahoo Finance official monthly pricing begins Nov 2017; earlier dates are disabled.",
    },
  };

  const I18N = {
    ko: {
      title: "그때 투자했다면, 지금 얼마일까",
      subtitle: "2011년부터의 실제 시장 데이터로 자산 성장 추이를 확인해 보세요",
      tabs: { saving: "저축", deposit: "적금", stock: "주식", crypto: "가상자산" },
      stockLabel: "글로벌 대표 기업 (미국 · 한국 27종)",
      stockSearchPh: "기업명 또는 티커 검색 (예: 스타벅스, 아마존, NVDA)",
      cryptoLabel: "가상자산 선택",
      depositLabel: "연 이자율 (%)",
      modeDca: "적립식 (매월 투자)",
      modeLump: "거치식 (일시 투자)",
      amountLabelDca: "매월 투자 금액",
      amountLabelLump: "초기 투자 금액",
      amountUnitDca: "원 / 월",
      amountUnitLump: "원",
      startLabel: "투자 시작 시점",
      startBtn: "▶ 시뮬레이션 시작",
      bankCaption: "예상 평가 자산",
      play: "▶ 재생",
      pause: "⏸ 일시정지",
      restart: "↺ 처음부터",
      spdSlow: "0.5x 느리게",
      spdNormal: "1x 보통",
      spdFast: "2x 빠르게",
      copyBtn: "결과 복사",
      copied: "시뮬레이션 결과가 복사되었습니다.",
      principalLegend: "투자 원금",
      savingName: "현금 저축 (0%)",
      depositName: (r) => `정기 적금 · 예금 (연 ${r}%)`,
      unlistedTag: "거래 개시 전",
      groups: {
        bigtech: "미국 빅테크",
        tech: "반도체 · 전기차 · 성장주",
        brand: "글로벌 소비재 · 브랜드",
        finance: "미국 금융 · 우량주",
        index: "대표 지수 · 금",
        korea: "한국 대표 기업",
      },
      quickAmounts: [
        { label: "월 13.5만 (담배 1갑/일)", val: 135000 },
        { label: "월 15만 (커피 1잔/일)", val: 150000 },
        { label: "월 30만 (일 1만 원)", val: 300000 },
        { label: "월 50만 원", val: 500000 },
        { label: "월 100만 원", val: 1000000 },
      ],
      quickAmountsLump: [
        { label: "100만 원", val: 1000000 },
        { label: "500만 원", val: 5000000 },
        { label: "1,000만 원", val: 10000000 },
        { label: "5,000만 원", val: 50000000 },
        { label: "1억 원", val: 100000000 },
      ],
      milestones: [
        { amount: 10000, label: "🍲 국밥", unit: "그릇" },
        { amount: 300000, label: "🎧 에어팟 프로", unit: "개" },
        { amount: 1500000, label: "📱 아이폰", unit: "대" },
        { amount: 5000000, label: "✈️ 유럽 여행", unit: "회" },
        { amount: 25000000, label: "🚗 준중형 세단", unit: "대" },
        { amount: 45000000, label: "🚗 준대형 세단", unit: "대" },
        { amount: 150000000, label: "🏎️ 스포츠카 (포르쉐)", unit: "대" },
        { amount: 1200000000, label: "🏠 서울 아파트", unit: "채" },
        { amount: 5000000000, label: "🏢 강남 빌딩", unit: "채" },
      ],
      disclaimer: (src, gen) =>
        `• 데이터 출처: ${src} (기준일: ${gen})<br>• 월말 종가 기준 단순 시뮬레이션이며 미국 자산·가상자산은 해당 시점의 실제 원/달러 환율을 반영했습니다. 배당금, 거래 수수료 및 세금은 제외되며 투자 권유가 아닙니다.`,
    },
    en: {
      title: "If You Had Invested",
      subtitle: "Explore how your portfolio would have grown using actual market data since 2011",
      tabs: { saving: "Cash", deposit: "Savings", stock: "Stocks", crypto: "Crypto" },
      stockLabel: "Global Blue Chips (27 Stocks & Indices)",
      stockSearchPh: "Search company or ticker (e.g. Starbucks, NVDA, Costco)",
      cryptoLabel: "Select Cryptocurrency",
      depositLabel: "Annual Interest Rate (%)",
      modeDca: "Monthly DCA",
      modeLump: "Lump Sum",
      amountLabelDca: "Monthly Investment",
      amountLabelLump: "Initial Investment",
      amountUnitDca: "USD / mo",
      amountUnitLump: "USD",
      startLabel: "Start Date",
      startBtn: "▶ Start Simulation",
      bankCaption: "Estimated Portfolio Value",
      play: "▶ Play",
      pause: "⏸ Pause",
      restart: "↺ Restart",
      spdSlow: "0.5x Slow",
      spdNormal: "1x Normal",
      spdFast: "2x Fast",
      copyBtn: "Copy Summary",
      copied: "Simulation summary copied.",
      principalLegend: "Total Principal",
      savingName: "Cash Holding (0%)",
      depositName: (r) => `Fixed Savings (${r}% APY)`,
      unlistedTag: "Not yet listed",
      groups: {
        bigtech: "US Big Tech",
        tech: "Semiconductors · EV · Growth",
        brand: "Global Consumer Brands",
        finance: "US Finance & Blue Chips",
        index: "Indices & Gold",
        korea: "Korean Market Leaders",
      },
      quickAmounts: [
        { label: "$150/mo (Daily Coffee)", val: 150 },
        { label: "$300/mo ($10/day)", val: 300 },
        { label: "$500 / mo", val: 500 },
        { label: "$1,000 / mo", val: 1000 },
        { label: "$2,000 / mo", val: 2000 },
      ],
      quickAmountsLump: [
        { label: "$1,000", val: 1000 },
        { label: "$5,000", val: 5000 },
        { label: "$10,000", val: 10000 },
        { label: "$50,000", val: 50000 },
        { label: "$100,000", val: 100000 },
      ],
      milestones: [
        { amount: 5, label: "☕ Coffee", unit: "cups" },
        { amount: 250, label: "🎧 AirPods Pro", unit: "pairs" },
        { amount: 1100, label: "📱 iPhone", unit: "" },
        { amount: 4000, label: "✈️ Europe Trip", unit: "trips" },
        { amount: 15000, label: "🚗 Compact Car", unit: "" },
        { amount: 42000, label: "⚡ Tesla Model 3", unit: "" },
        { amount: 130000, label: "🏎️ Porsche 911", unit: "" },
        { amount: 500000, label: "🏠 US Home", unit: "" },
        { amount: 3000000, label: "🏝️ Luxury Estate", unit: "" },
      ],
      disclaimer: (src, gen) =>
        `• Source: ${src} (Updated: ${gen})<br>• Based on historical month-end closes. Dividends, trading fees, and taxes are excluded. Provided for informational simulation only.`,
    },
  };

  const state = {
    lang: "ko",
    mode: "dca", // "dca" | "lump"
    tab: "stock", // saving | deposit | stock | crypto
    stockId: "NVDA",
    cryptoId: "BTC",
    depositRate: 3.0,
    monthlyKo: 300000,
    monthlyEn: 300,
    lumpKo: 100000000,
    lumpEn: 10000,
    startMonth: "2016-01",
    monthsPerSec: 2.5,
    isPlaying: false,
    progress: 0,
    rafId: null,
    lastTs: 0,
    peakSoFar: 0,
    pulsePhase: 0,
    searchQuery: "",
  };

  let series = {
    months: [],
    values: [],
    invested: [],
    unitPricesKrw: [],
    unitPricesUsd: [],
    fxList: [],
    assetCurrency: "KRW",
    color: "#3182f6",
    name: "",
    notice: "",
    depositFinal: 0,
  };

  let chart = null;
  let currentHead = { val: 0, pct: 0, isSurge: false };

  // DOM
  const stockOption = document.getElementById("stockOption");
  const cryptoOption = document.getElementById("cryptoOption");
  const depositOption = document.getElementById("depositOption");
  const stockQuickPills = document.getElementById("stockQuickPills");
  const stockSearchInput = document.getElementById("stockSearchInput");
  const stockFullSelect = document.getElementById("stockFullSelect");
  const rateInput = document.getElementById("rateInput");
  const monthlyInput = document.getElementById("monthlyInput");
  const amountHelper = document.getElementById("amountHelper");
  const startMonthSelect = document.getElementById("startMonthSelect");
  const quickAmountsEl = document.getElementById("quickAmounts");
  const noticeBar = document.getElementById("noticeBar");

  const dateBadge = document.getElementById("dateBadge");
  const liveDateText = document.getElementById("liveDateText");
  const liveAssetName = document.getElementById("liveAssetName");
  const momentumBadge = document.getElementById("momentumBadge");
  const liveAmount = document.getElementById("liveAmount");
  const liveRate = document.getElementById("liveRate");
  const liveSub = document.getElementById("liveSub");
  const liveExpectPill = document.getElementById("liveExpectPill");
  const nextGoalText = document.getElementById("nextGoalText");
  const milestoneFill = document.getElementById("milestoneFill");

  const timeScrubber = document.getElementById("timeScrubber");
  const rangeStartLabel = document.getElementById("rangeStartLabel");
  const rangeEndLabel = document.getElementById("rangeEndLabel");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const finalSummaryText = document.getElementById("finalSummaryText");

  function t() {
    return I18N[state.lang];
  }

  function getMonthly() {
    if (state.mode === "lump") {
      return state.lang === "ko" ? state.lumpKo : state.lumpEn;
    }
    return state.lang === "ko" ? state.monthlyKo : state.monthlyEn;
  }

  function setMonthly(val) {
    if (state.mode === "lump") {
      if (state.lang === "ko") state.lumpKo = Math.max(10000, val);
      else state.lumpEn = Math.max(10, val);
    } else {
      if (state.lang === "ko") state.monthlyKo = Math.max(1000, val);
      else state.monthlyEn = Math.max(10, val);
    }
  }

  function parseAmountInput(str) {
    const digits = String(str || "").replace(/[^\d]/g, "");
    return digits ? Number(digits) : 0;
  }

  function syncAmountDisplay() {
    const val = getMonthly();
    monthlyInput.value = val.toLocaleString();
    if (amountHelper) {
      amountHelper.textContent =
        state.lang === "ko"
          ? `= ${formatMoney(val)}`
          : `= $${val.toLocaleString()}`;
    }
  }

  function assetName(asset) {
    return state.lang === "ko" ? asset.nameKo : asset.nameEn;
  }

  function formatExactMoney(val) {
    if (state.lang === "ko") return `${Math.round(val).toLocaleString()}원`;
    return `$${Math.round(val).toLocaleString()}`;
  }

  function formatMoney(val) {
    if (val === null || val === undefined || isNaN(val)) return "-";
    const abs = Math.abs(val);
    const sign = val < 0 ? "-" : "";
    if (state.lang === "ko") {
      if (abs >= 1e8) {
        const eok = Math.floor(abs / 1e8);
        const man = Math.round((abs % 1e8) / 1e4);
        return man > 0 ? `${sign}${eok}억 ${man.toLocaleString()}만 원` : `${sign}${eok}억 원`;
      }
      if (abs >= 1e4) return `${sign}${Math.round(abs / 1e4).toLocaleString()}만 원`;
      return `${sign}${Math.round(abs).toLocaleString()}원`;
    } else {
      if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
      if (abs >= 1e4) return `${sign}$${Math.round(abs).toLocaleString()}`;
      return `${sign}$${Math.round(abs).toLocaleString()}`;
    }
  }

  function formatShortMoney(val) {
    const abs = Math.abs(val);
    if (state.lang === "ko") {
      if (abs >= 1e8) return `${(val / 1e8).toFixed(1)}억`;
      if (abs >= 1e4) return `${Math.round(val / 1e4).toLocaleString()}만`;
      return `${Math.round(val)}`;
    } else {
      if (abs >= 1e6) return `$${(val / 1e6).toFixed(1)}M`;
      if (abs >= 1e3) return `$${Math.round(val / 1e3)}K`;
      return `$${Math.round(val)}`;
    }
  }

  function formatMonthLabel(ym) {
    if (state.lang === "ko") return ym.replace("-", "년 ") + "월";
    const [y, m] = ym.split("-");
    const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${names[Number(m) - 1]} ${y}`;
  }

  function getMilestoneStatus(amount) {
    const list = t().milestones;
    let cur = list[0];
    let next = list[1];
    for (let i = 0; i < list.length; i++) {
      if (amount >= list[i].amount) {
        cur = list[i];
        next = list[i + 1] || null;
      } else {
        break;
      }
    }
    const count = amount / cur.amount;
    const countStr = count >= 10 ? Math.floor(count).toLocaleString() : count.toFixed(1);
    const curText =
      state.lang === "ko"
        ? `${cur.label} 약 ${countStr}${cur.unit}`
        : `${cur.label} × ${countStr}${cur.unit ? " " + cur.unit : ""}`;

    if (!next) {
      return {
        curText,
        nextText: state.lang === "ko" ? "🏆 최고 등급 달성!" : "🏆 Top Milestone Reached!",
        pct: 100,
      };
    }

    const pct = Math.max(0, Math.min(100, Math.round((amount / next.amount) * 100)));
    const nextText =
      state.lang === "ko"
        ? `다음 목표: ${next.label} (${formatMoney(next.amount)}) · ${pct}%`
        : `Next: ${next.label} (${formatMoney(next.amount)}) · ${pct}%`;
    return { curText, nextText, pct };
  }

  function getCurrentAssetMinMonth() {
    if (state.tab === "stock") {
      return DATA.assets[state.stockId]?.startMonth || DATA.months[0];
    }
    if (state.tab === "crypto") {
      return DATA.assets[state.cryptoId]?.startMonth || DATA.months[0];
    }
    return DATA.months[0];
  }

  function renderStartMonthOptions() {
    const minMonth = getCurrentAssetMinMonth();
    const selectable = DATA.months.slice(0, -1);
    startMonthSelect.innerHTML = selectable
      .map((m) => {
        const beforeListing = m < minMonth;
        const suffix = beforeListing ? ` (${t().unlistedTag})` : "";
        return `<option value="${m}" ${beforeListing ? "disabled" : ""}>${formatMonthLabel(m)}${suffix}</option>`;
      })
      .join("");
    if (state.startMonth < minMonth) {
      state.startMonth = minMonth;
    }
    startMonthSelect.value = state.startMonth;
  }

  function renderStockControls() {
    // Quick popular 6
    stockQuickPills.innerHTML = POPULAR_STOCKS.map((id) => {
      const a = DATA.assets[id];
      return `<button class="pill ${state.stockId === id ? "active" : ""}" data-stock="${id}">${assetName(a)}</button>`;
    }).join("");

    stockQuickPills.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.stockId = btn.dataset.stock;
        renderStockControls();
        rebuildReady();
      });
    });

    // Full categorized select filtered by searchQuery
    const q = state.searchQuery.trim().toLowerCase();
    const groupsHtml = GROUP_ORDER.map((grp) => {
      const items = Object.values(DATA.assets).filter((a) => {
        if (a.group !== grp) return false;
        if (!q) return true;
        return (
          a.nameKo.toLowerCase().includes(q) ||
          a.nameEn.toLowerCase().includes(q) ||
          a.ticker.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q)
        );
      });
      if (items.length === 0) return "";
      const opts = items
        .map((a) => {
          const sinceTag = a.startMonth > "2011-01" ? ` · ${a.startMonth.replace("-", ".")}~` : "";
          return `<option value="${a.id}" ${state.stockId === a.id ? "selected" : ""}>${assetName(a)} (${a.ticker}${sinceTag})</option>`;
        })
        .join("");
      return `<optgroup label="${t().groups[grp]}">${opts}</optgroup>`;
    }).join("");

    stockFullSelect.innerHTML =
      groupsHtml ||
      `<option disabled>${state.lang === "ko" ? "검색 결과 없음" : "No match found"}</option>`;
    if (DATA.assets[state.stockId]) {
      stockFullSelect.value = state.stockId;
    }
  }

  function applyLanguageUI() {
    const tr = t();
    document.documentElement.lang = state.lang;
    document.getElementById("titleText").textContent = tr.title;
    document.getElementById("subtitleText").textContent = tr.subtitle;
    document.getElementById("tabSaving").textContent = tr.tabs.saving;
    document.getElementById("tabDeposit").textContent = tr.tabs.deposit;
    document.getElementById("tabStock").textContent = tr.tabs.stock;
    document.getElementById("tabCrypto").textContent = tr.tabs.crypto;

    document.getElementById("stockLabel").textContent = tr.stockLabel;
    stockSearchInput.placeholder = tr.stockSearchPh;
    document.getElementById("cryptoLabel").textContent = tr.cryptoLabel;
    document.getElementById("cryptoBtcBtn").textContent =
      state.lang === "ko" ? "비트코인 (BTC)" : "Bitcoin (BTC)";
    document.getElementById("cryptoEthBtn").textContent =
      state.lang === "ko" ? "이더리움 (ETH)" : "Ethereum (ETH)";

    document.getElementById("depositLabel").textContent = tr.depositLabel;
    document.getElementById("modeDcaBtn").textContent = tr.modeDca;
    document.getElementById("modeLumpBtn").textContent = tr.modeLump;
    document.getElementById("amountLabel").textContent =
      state.mode === "lump" ? tr.amountLabelLump : tr.amountLabelDca;
    document.getElementById("amountUnit").textContent =
      state.mode === "lump" ? tr.amountUnitLump : tr.amountUnitDca;
    document.getElementById("startLabel").textContent = tr.startLabel;
    document.getElementById("startReplayBtn").textContent = tr.startBtn;
    document.getElementById("bankCaption").textContent = tr.bankCaption;

    document.getElementById("restartBtn").textContent = tr.restart;
    document.getElementById("spdSlow").textContent = tr.spdSlow;
    document.getElementById("spdNormal").textContent = tr.spdNormal;
    document.getElementById("spdFast").textContent = tr.spdFast;
    document.getElementById("copyShareBtn").textContent = tr.copyBtn;

    // Input value formatted with commas
    syncAmountDisplay();

    // Start month select (disables months before the selected asset's listing/trading start)
    renderStartMonthOptions();

    // Quick amounts
    const qList = state.mode === "lump" ? tr.quickAmountsLump : tr.quickAmounts;
    quickAmountsEl.innerHTML = qList
      .map((q) => `<button class="quick-btn" data-amt="${q.val}">${q.label}</button>`)
      .join("");
    quickAmountsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMonthly(Number(btn.dataset.amt));
        syncAmountDisplay();
        rebuildReady();
      });
    });

    // Disclaimer
    const src = state.lang === "ko" ? DATA.sourceKo : DATA.sourceEn;
    document.getElementById("disclaimerText").innerHTML = tr.disclaimer(src, DATA.generatedAt);

    renderStockControls();
  }

  function computeSeries() {
    const requestedStart = state.startMonth;
    renderStartMonthOptions();
    const adjustedByListing = state.startMonth !== requestedStart;

    const startIdx = DATA.months.indexOf(state.startMonth);
    const rawMonths = DATA.months.slice(startIdx);
    const amount = getMonthly();
    const isLump = state.mode === "lump";

    const months = [];
    const values = [];
    const invested = [];
    const unitPricesKrw = [];
    const unitPricesUsd = [];
    const fxList = [];
    let assetCurrency = "KRW";
    let color = "#3182f6";
    let name = "";
    let notice = "";
    let depBal = isLump ? amount : 0;
    const depR = 0.03 / 12;

    if (state.tab === "saving") {
      name = t().savingName;
      color = "#64748b";
      let inv = 0;
      for (let i = 0; i < rawMonths.length; i++) {
        if (isLump) {
          inv = amount;
          if (i > 0) depBal = depBal * (1 + depR);
        } else {
          inv += amount;
          depBal = (depBal + amount) * (1 + depR);
        }
        months.push(rawMonths[i]);
        invested.push(inv);
        values.push(inv);
        unitPricesKrw.push(null);
        unitPricesUsd.push(null);
        fxList.push(DATA.fx[startIdx + i]);
      }
    } else if (state.tab === "deposit") {
      name = t().depositName(state.depositRate);
      color = "#0ea5e9";
      const r = (state.depositRate / 100) / 12;
      let bal = isLump ? amount : 0;
      let inv = 0;
      for (let i = 0; i < rawMonths.length; i++) {
        if (isLump) {
          inv = amount;
          if (i > 0) {
            bal = bal * (1 + r);
            depBal = depBal * (1 + depR);
          }
        } else {
          inv += amount;
          bal = (bal + amount) * (1 + r);
          depBal = (depBal + amount) * (1 + depR);
        }
        months.push(rawMonths[i]);
        invested.push(inv);
        values.push(Math.round(bal));
        unitPricesKrw.push(null);
        unitPricesUsd.push(null);
        fxList.push(DATA.fx[startIdx + i]);
      }
    } else {
      const assetId = state.tab === "crypto" ? state.cryptoId : state.stockId;
      const asset = DATA.assets[assetId];
      name = assetName(asset);
      assetCurrency = asset.currency;
      color = asset.color || "#3182f6";
      const priceArr = state.lang === "ko" ? asset.pricesKrw : asset.pricesUsd;
      const prices = priceArr.slice(startIdx);
      let shares = 0;
      let inv = 0;
      let boughtLump = false;

      for (let i = 0; i < rawMonths.length; i++) {
        const p = prices[i];
        if (p === null || p === undefined || p <= 0) continue;
        if (isLump) {
          if (!boughtLump) {
            inv = amount;
            shares = amount / p;
            depBal = amount;
            boughtLump = true;
          } else {
            depBal = depBal * (1 + depR);
          }
        } else {
          inv += amount;
          shares += amount / p;
          depBal = (depBal + amount) * (1 + depR);
        }
        months.push(rawMonths[i]);
        invested.push(inv);
        values.push(Math.round(shares * p));
        unitPricesKrw.push(asset.pricesKrw[startIdx + i]);
        unitPricesUsd.push(asset.pricesUsd[startIdx + i]);
        fxList.push(DATA.fx[startIdx + i]);
      }
      const customNote = ASSET_START_NOTES[assetId]?.[state.lang];
      if (customNote) {
        notice = adjustedByListing
          ? customNote +
            (state.lang === "ko"
              ? ` (시작 시점을 ${formatMonthLabel(months[0])}로 자동 맞춤)`
              : ` (Start date adjusted to ${formatMonthLabel(months[0])}.)`)
          : customNote;
      }
    }

    series = {
      months,
      values,
      invested,
      unitPricesKrw,
      unitPricesUsd,
      fxList,
      assetCurrency,
      color,
      name,
      notice,
      depositFinal: Math.round(depBal),
    };

    if (notice) {
      noticeBar.textContent = "ℹ️ " + notice;
      noticeBar.classList.add("show");
    } else {
      noticeBar.classList.remove("show");
    }

    rangeStartLabel.textContent = months[0];
    rangeEndLabel.textContent = months[months.length - 1];
    timeScrubber.max = String(months.length - 1);
    liveAssetName.textContent = name;
  }

  function hexToRgba(hex, a) {
    const h = hex.replace("#", "");
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a.toFixed(3)})`;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  const liveHeadPlugin = {
    id: "liveHeadPlugin",
    afterDatasetsDraw(c) {
      const meta = c.getDatasetMeta(0);
      if (!meta || !meta.data || meta.data.length === 0) return;
      const pt = meta.data[meta.data.length - 1];
      if (!pt || isNaN(pt.x) || isNaN(pt.y)) return;

      const { ctx, chartArea } = c;
      const x = pt.x;
      const y = pt.y;
      const color = currentHead.isSurge ? "#f04452" : series.color;

      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = color + "55";
      ctx.lineWidth = 1.2;
      ctx.moveTo(x, y);
      ctx.lineTo(x, chartArea.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      const ripple = state.pulsePhase % 1;
      const rOuter = 6 + ripple * 16;
      const alpha = Math.max(0, 0.52 * (1 - ripple));
      ctx.beginPath();
      ctx.arc(x, y, rOuter, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(color, alpha);
      ctx.fill();

      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.shadowBlur = 0;

      const label = state.lang === "ko" ? formatShortMoney(currentHead.val) + "원" : formatShortMoney(currentHead.val);
      ctx.font = "800 12px -apple-system, BlinkMacSystemFont, Pretendard, sans-serif";
      const tw = ctx.measureText(label).width;
      const boxW = tw + 18;
      const boxH = 24;
      let bx = x - boxW / 2;
      if (bx + boxW > chartArea.right - 4) bx = chartArea.right - boxW - 4;
      if (bx < chartArea.left + 4) bx = chartArea.left + 4;
      let by = y - boxH - 12;
      if (by < chartArea.top + 4) by = y + 14;

      roundRect(ctx, bx, by, boxW, boxH, 8);
      ctx.fillStyle = currentHead.isSurge ? "#f04452" : "#191f28";
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx + boxW / 2, by + boxH / 2 + 0.5);
      ctx.restore();
    },
  };

  function createChart() {
    const ctx = document.getElementById("mainChart").getContext("2d");
    if (chart) chart.destroy();

    const grad = ctx.createLinearGradient(0, 0, 0, 320);
    grad.addColorStop(0, series.color + "36");
    grad.addColorStop(1, series.color + "00");

    chart = new Chart(ctx, {
      type: "line",
      plugins: [liveHeadPlugin],
      data: {
        labels: [],
        datasets: [
          {
            label: series.name,
            data: [],
            borderColor: series.color,
            backgroundColor: grad,
            fill: true,
            borderWidth: 3.2,
            tension: 0.25,
            pointRadius: 0,
            pointHoverRadius: 6,
          },
          {
            label: t().principalLegend,
            data: [],
            borderColor: "#cbd5e1",
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            tension: 0,
            pointRadius: 0,
            pointHoverRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        layout: { padding: { top: 28, right: 16 } },
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: {
            position: "top",
            align: "end",
            labels: { color: "#6b7684", usePointStyle: true, boxWidth: 8, font: { size: 12, weight: "600" } },
          },
          tooltip: {
            backgroundColor: "#191f28",
            titleColor: "#ffffff",
            bodyColor: "#e5e8eb",
            padding: 10,
            cornerRadius: 10,
            callbacks: {
              label: (c) => ` ${c.dataset.label}: ${formatMoney(c.parsed.y)}`,
              afterBody: (items) => {
                if (!items || items.length === 0) return "";
                const idx = items[0].dataIndex;
                const pUsd = series.unitPricesUsd[idx];
                const pKrw = series.unitPricesKrw[idx];
                const fxVal = series.fxList[idx];
                if (pKrw == null) return "";
                if (state.lang === "ko") {
                  if (series.assetCurrency === "USD") {
                    return `\n 당시 기준가: $${pUsd.toLocaleString()} (환율 ${fxVal.toLocaleString()}원)`;
                  }
                  return `\n 당시 기준가: ${Math.round(pKrw).toLocaleString()}원`;
                } else {
                  return `\n Reference Price: $${pUsd.toLocaleString()}`;
                }
              },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: "#8b95a1", maxTicksLimit: 7, font: { size: 11, weight: "600" } },
            grid: { display: false },
            border: { color: "#e5e8eb" },
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: "#8b95a1",
              font: { size: 11, weight: "600" },
              callback: (v) => formatShortMoney(v),
            },
            grid: { color: "#f2f4f6" },
            border: { display: false },
          },
        },
      },
    });
  }

  function renderProgress(prog) {
    const maxIdx = series.months.length - 1;
    const clamped = Math.max(0, Math.min(prog, maxIdx));
    state.progress = clamped;

    const baseIdx = Math.floor(clamped);
    const nextIdx = Math.min(baseIdx + 1, maxIdx);
    const frac = clamped - baseIdx;

    const val = Math.round(series.values[baseIdx] + (series.values[nextIdx] - series.values[baseIdx]) * frac);
    const inv = Math.round(series.invested[baseIdx] + (series.invested[nextIdx] - series.invested[baseIdx]) * frac);
    const ym = series.months[baseIdx];
    const profit = val - inv;
    const pct = inv > 0 ? (profit / inv) * 100 : 0;

    const prevVal = baseIdx > 0 ? series.values[baseIdx - 1] : val;
    const momChange = prevVal > 0 ? ((series.values[nextIdx] - prevVal) / prevVal) * 100 : 0;
    const isAth = val > state.peakSoFar && baseIdx > 5 && pct > 15;
    if (val > state.peakSoFar) state.peakSoFar = val;
    const isSurge = (momChange >= 10 || isAth) && state.tab !== "saving" && state.tab !== "deposit";

    currentHead = { val, pct, isSurge };

    liveDateText.textContent = formatMonthLabel(ym);
    liveAmount.textContent = formatExactMoney(val);
    liveAmount.classList.toggle("surge", momChange >= 12 && state.isPlaying && state.tab !== "saving" && state.tab !== "deposit");

    const sign = pct >= 0 ? "+" : "";
    liveRate.textContent = `${sign}${pct.toFixed(1)}%`;
    liveRate.className = "live-rate " + (pct > 0.05 ? "up" : pct < -0.05 ? "down" : "flat");

    const profitSign = profit >= 0 ? "+" : "";
    liveSub.textContent =
      state.lang === "ko"
        ? `투자 원금 ${formatMoney(inv)} · 평가 손익 ${profitSign}${formatMoney(profit)} (${baseIdx + 1}개월차)`
        : `Principal ${formatMoney(inv)} · Return ${profitSign}${formatMoney(profit)} (Month ${baseIdx + 1})`;
    timeScrubber.value = String(baseIdx);

    // Milestone bar
    const ms = getMilestoneStatus(val);
    liveExpectPill.textContent = ms.curText;
    nextGoalText.textContent = ms.nextText;
    milestoneFill.style.width = `${ms.pct}%`;

    // Momentum badge
    if (state.tab === "saving" || state.tab === "deposit") {
      momentumBadge.className = "momentum-badge";
      momentumBadge.textContent = "";
    } else if (momChange >= 12) {
      momentumBadge.className = "momentum-badge show surge";
      momentumBadge.textContent =
        state.lang === "ko" ? `강세 구간 (+${momChange.toFixed(0)}%)` : `Strong Rally (+${momChange.toFixed(0)}%)`;
    } else if (isAth) {
      momentumBadge.className = "momentum-badge show ath";
      momentumBadge.textContent = state.lang === "ko" ? "신고가 경신" : "New All-Time High";
    } else if (momChange <= -10) {
      momentumBadge.className = "momentum-badge show drop";
      momentumBadge.textContent =
        state.lang === "ko" ? `조정 구간 (${momChange.toFixed(0)}%)` : `Pullback (${momChange.toFixed(0)}%)`;
    } else {
      momentumBadge.className = "momentum-badge";
    }

    const labels = series.months.slice(0, baseIdx + 1);
    const vals = series.values.slice(0, baseIdx + 1);
    const invs = series.invested.slice(0, baseIdx + 1);

    if (frac > 0.01 && nextIdx > baseIdx) {
      labels.push(series.months[nextIdx]);
      vals.push(val);
      invs.push(inv);
    }

    chart.data.labels = labels;
    chart.data.datasets[0].data = vals;
    chart.data.datasets[0].borderColor = isSurge ? "#f04452" : series.color;
    chart.data.datasets[1].data = invs;
    chart.update("none");

    if (clamped >= maxIdx - 0.001) {
      const diff = val - series.depositFinal;
      if (state.lang === "ko") {
        const diffText =
          state.tab === "deposit"
            ? `총 원금 ${formatMoney(inv)} → 이자 ${formatMoney(profit)}`
            : `연 3% 적금보다 ${diff >= 0 ? "+" : ""}${formatMoney(diff)} 차이`;
        finalSummaryText.innerHTML = `최종 기대치: <span>${ms.curText}</span> · ${diffText}`;
      } else {
        const diffText =
          state.tab === "deposit"
            ? `Invested ${formatMoney(inv)} → Interest ${formatMoney(profit)}`
            : `${diff >= 0 ? "+" : ""}${formatMoney(diff)} vs 3% Savings`;
        finalSummaryText.innerHTML = `Final Result: <span>${ms.curText}</span> · ${diffText}`;
      }
    } else {
      const pctDone = Math.round((clamped / maxIdx) * 100);
      if (!state.isPlaying && clamped === 0) {
        finalSummaryText.innerHTML =
          state.lang === "ko"
            ? `설정이 완료되었습니다. <span>▶ 시뮬레이션 시작</span> 버튼을 눌러 추이를 확인하세요.`
            : `Ready. Press <span>▶ Start Simulation</span> to view the growth curve.`;
      } else {
        finalSummaryText.innerHTML =
          state.lang === "ko"
            ? `${ym.slice(0, 4)}년 시뮬레이션 진행 중 (<span>${pctDone}%</span>)`
            : `Simulating ${ym.slice(0, 4)} (<span>${pctDone}%</span>)`;
      }
    }
  }

  function tick(ts) {
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(0.1, (ts - state.lastTs) / 1000);
    state.lastTs = ts;
    state.pulsePhase += dt * 1.4;

    if (state.isPlaying) {
      const nextProg = state.progress + dt * state.monthsPerSec;
      const maxIdx = series.months.length - 1;
      if (nextProg >= maxIdx) {
        renderProgress(maxIdx);
        stopPlayback();
      } else {
        renderProgress(nextProg);
      }
    } else if (chart) {
      chart.update("none");
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function stopPlayback() {
    state.isPlaying = false;
    playPauseBtn.textContent = t().play;
    dateBadge.classList.add("paused");
    liveAmount.classList.remove("surge");
  }

  function startPlayback(fromStart = false) {
    const maxIdx = series.months.length - 1;
    if (fromStart || state.progress >= maxIdx - 0.01) {
      state.progress = 0;
      state.peakSoFar = 0;
      renderProgress(0);
    }
    state.isPlaying = true;
    state.lastTs = 0;
    playPauseBtn.textContent = t().pause;
    dateBadge.classList.remove("paused");
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function rebuildReady() {
    stopPlayback();
    computeSeries();
    createChart();
    state.progress = 0;
    state.peakSoFar = 0;
    renderProgress(0);
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function rebuildAndPlay() {
    computeSeries();
    createChart();
    startPlayback(true);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 1800);
  }

  // Investment mode toggle (DCA vs Lump Sum)
  document.querySelectorAll("#modeToggle .mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.mode === btn.dataset.mode) return;
      document.querySelectorAll("#modeToggle .mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;
      applyLanguageUI();
      rebuildReady();
    });
  });

  // Language toggle
  document.querySelectorAll("#langToggle .lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.lang === btn.dataset.lang) return;
      document.querySelectorAll("#langToggle .lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.lang = btn.dataset.lang;
      applyLanguageUI();
      rebuildReady();
    });
  });

  // Tab switching
  document.querySelectorAll("#categoryTabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryTabs .tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.tab = btn.dataset.tab;
      stockOption.classList.toggle("hidden", state.tab !== "stock");
      cryptoOption.classList.toggle("hidden", state.tab !== "crypto");
      depositOption.classList.toggle("hidden", state.tab !== "deposit");
      rebuildReady();
    });
  });

  // Stock search & select
  stockSearchInput.addEventListener("input", () => {
    state.searchQuery = stockSearchInput.value;
    renderStockControls();
    // Auto-select first match if user typed something specific
    if (stockFullSelect.options.length > 0 && !stockFullSelect.options[0].disabled) {
      const firstVal = stockFullSelect.options[0].value;
      if (firstVal && firstVal !== state.stockId && state.searchQuery.trim().length >= 2) {
        state.stockId = firstVal;
        stockFullSelect.value = firstVal;
        rebuildReady();
      }
    }
  });

  stockFullSelect.addEventListener("change", () => {
    state.stockId = stockFullSelect.value;
    renderStockControls();
    rebuildReady();
  });

  // Crypto pills
  document.querySelectorAll("#cryptoPills .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#cryptoPills .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.cryptoId = btn.dataset.crypto;
      rebuildReady();
    });
  });

  // Deposit rate
  document.querySelectorAll("#depositOption .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#depositOption .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.depositRate = Number(btn.dataset.rate);
      rateInput.value = state.depositRate;
      rebuildReady();
    });
  });

  rateInput.addEventListener("change", () => {
    state.depositRate = Math.max(0, Number(rateInput.value) || 0);
    document.querySelectorAll("#depositOption .pill").forEach((b) => b.classList.remove("active"));
    rebuildReady();
  });

  monthlyInput.addEventListener("input", () => {
    const raw = parseAmountInput(monthlyInput.value);
    if (raw > 0) {
      monthlyInput.value = raw.toLocaleString();
      setMonthly(raw);
      if (amountHelper) {
        amountHelper.textContent =
          state.lang === "ko" ? `= ${formatMoney(getMonthly())}` : `= $${getMonthly().toLocaleString()}`;
      }
      rebuildReady();
    } else {
      monthlyInput.value = "";
      if (amountHelper) amountHelper.textContent = "";
    }
  });

  monthlyInput.addEventListener("blur", () => {
    const raw = parseAmountInput(monthlyInput.value);
    setMonthly(raw || (state.lang === "ko" ? 10000 : 100));
    syncAmountDisplay();
    rebuildReady();
  });

  startMonthSelect.addEventListener("change", () => {
    state.startMonth = startMonthSelect.value;
    rebuildReady();
  });

  document.getElementById("startReplayBtn").addEventListener("click", () => {
    const raw = parseAmountInput(monthlyInput.value);
    setMonthly(raw || (state.lang === "ko" ? 10000 : 100));
    syncAmountDisplay();
    state.startMonth = startMonthSelect.value;
    rebuildAndPlay();
  });

  playPauseBtn.addEventListener("click", () => {
    if (state.isPlaying) stopPlayback();
    else startPlayback(false);
  });

  document.getElementById("restartBtn").addEventListener("click", () => {
    startPlayback(true);
  });

  const SPEED_MAP = { slow: 1.2, normal: 2.5, fast: 6.0 };
  document.querySelectorAll("#speedGroup .ctrl-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#speedGroup .ctrl-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.monthsPerSec = SPEED_MAP[btn.dataset.speed] || 2.5;
    });
  });

  timeScrubber.addEventListener("input", () => {
    stopPlayback();
    state.peakSoFar = 0;
    renderProgress(Number(timeScrubber.value));
  });

  document.getElementById("copyShareBtn").addEventListener("click", () => {
    const lastIdx = series.months.length - 1;
    const finalVal = series.values[lastIdx];
    const finalInv = series.invested[lastIdx];
    const pct = finalInv > 0 ? (((finalVal - finalInv) / finalInv) * 100).toFixed(1) : "0.0";
    const ms = getMilestoneStatus(finalVal);
    const startLabel = formatMonthLabel(series.months[0]);
    const endLabel = formatMonthLabel(series.months[lastIdx]);
    const isLump = state.mode === "lump";
    const text =
      state.lang === "ko"
        ? [
            `📊 ${startLabel} ~ ${endLabel} 시뮬레이션 결과`,
            isLump
              ? `${startLabel}에 ${formatMoney(getMonthly())}을 [${series.name}]에 거치식 투자했을 때:`
              : `매월 ${formatMoney(getMonthly())}씩 [${series.name}]에 적립식 투자했을 때:`,
            `• 투자 원금: ${formatMoney(finalInv)}`,
            `• 예상 평가 자산: ${formatExactMoney(finalVal)} (${Number(pct) >= 0 ? "+" : ""}${pct}%)`,
            `• 체감 환산: ${ms.curText}`,
          ].join("\n")
        : [
            `📊 ${startLabel} – ${endLabel} Simulation`,
            isLump
              ? `Lump sum of ${formatMoney(getMonthly())} into ${series.name} in ${startLabel}:`
              : `Monthly DCA of ${formatMoney(getMonthly())}/mo into ${series.name}:`,
            `• Total Principal: ${formatMoney(finalInv)}`,
            `• Estimated Value: ${formatExactMoney(finalVal)} (${Number(pct) >= 0 ? "+" : ""}${pct}%)`,
            `• Milestone: ${ms.curText}`,
          ].join("\n");

    navigator.clipboard
      .writeText(text)
      .then(() => showToast(t().copied))
      .catch(() => showToast("Copy failed"));
  });

  // Init (support ?lang=en or ?lang=ko URL parameter, stay paused until user clicks Start/Play)
  const urlParams = new URLSearchParams(window.location.search);
  const paramLang = urlParams.get("lang");
  if (paramLang === "en" || paramLang === "ko") {
    state.lang = paramLang;
    document.querySelectorAll("#langToggle .lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
  }
  applyLanguageUI();
  rebuildReady();
})();
