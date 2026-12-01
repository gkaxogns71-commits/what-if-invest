import json
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone, timedelta
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
START_YM = "2011-01"

def get_current_kst_month():
    """Return current YYYY-MM in KST so the final point always reflects today's latest market price."""
    now_kst = datetime.now(timezone(timedelta(hours=9)))
    return f"{now_kst.year:04d}-{now_kst.month:02d}"

END_YM = get_current_kst_month()
PERIOD1 = int(datetime(2010, 12, 1, tzinfo=timezone.utc).timestamp())
PERIOD2 = int((datetime.now(timezone.utc) + timedelta(days=2)).timestamp())

# 29 assets + USDKRW FX
SYMBOLS = [
    ("USDKRW", "KRW=X", "원/달러 환율", "USD/KRW", "FX", "fx", "#64748b", "1wk"),
    # 지수 / 안전자산
    ("SP500", "^GSPC", "S&P 500", "S&P 500", "USD", "index", "#10b981", "1mo"),
    ("NASDAQ", "QQQ", "나스닥 100 (QQQ)", "Nasdaq 100 (QQQ)", "USD", "index", "#0ea5e9", "1mo"),
    ("GOLD", "GLD", "금 (GLD ETF)", "Gold (GLD ETF)", "USD", "index", "#d97706", "1mo"),
    # 미국 빅테크
    ("AAPL", "AAPL", "애플", "Apple", "USD", "bigtech", "#334155", "1mo"),
    ("MSFT", "MSFT", "마이크로소프트", "Microsoft", "USD", "bigtech", "#0284c7", "1mo"),
    ("NVDA", "NVDA", "엔비디아", "NVIDIA", "USD", "bigtech", "#65a30d", "1mo"),
    ("GOOGL", "GOOGL", "구글 (알파벳)", "Google (Alphabet)", "USD", "bigtech", "#2563eb", "1mo"),
    ("AMZN", "AMZN", "아마존", "Amazon", "USD", "bigtech", "#f59e0b", "1mo"),
    ("META", "META", "메타 (페이스북)", "Meta (Facebook)", "USD", "bigtech", "#1d4ed8", "1mo"),
    # 전기차 / 반도체 / 성장
    ("TSLA", "TSLA", "테슬라", "Tesla", "USD", "tech", "#ef4444", "1mo"),
    ("AMD", "AMD", "AMD", "AMD", "USD", "tech", "#dc2626", "1mo"),
    ("AVGO", "AVGO", "브로드컴", "Broadcom", "USD", "tech", "#b91c1c", "1mo"),
    ("TSM", "TSM", "TSMC", "TSMC", "USD", "tech", "#0f766e", "1mo"),
    ("NFLX", "NFLX", "넷플릭스", "Netflix", "USD", "tech", "#e11d48", "1mo"),
    # 미국 유명 브랜드 / 소비재
    ("SBUX", "SBUX", "스타벅스", "Starbucks", "USD", "brand", "#15803d", "1mo"),
    ("KO", "KO", "코카콜라", "Coca-Cola", "USD", "brand", "#dc2626", "1mo"),
    ("MCD", "MCD", "맥도날드", "McDonald's", "USD", "brand", "#eab308", "1mo"),
    ("NKE", "NKE", "나이키", "Nike", "USD", "brand", "#1e293b", "1mo"),
    ("DIS", "DIS", "디즈니", "Disney", "USD", "brand", "#1d4ed8", "1mo"),
    ("COST", "COST", "코스트코", "Costco", "USD", "brand", "#2563eb", "1mo"),
    ("WMT", "WMT", "월마트", "Walmart", "USD", "brand", "#0284c7", "1mo"),
    ("V", "V", "비자 (Visa)", "Visa", "USD", "brand", "#1e40af", "1mo"),
    # 미국 금융 / 대표
    ("BRKB", "BRK-B", "버크셔 해서웨이", "Berkshire Hathaway", "USD", "finance", "#475569", "1mo"),
    ("JPM", "JPM", "JP모건", "JPMorgan Chase", "USD", "finance", "#0f172a", "1mo"),
    # 한국 대표주
    ("SAMSUNG", "005930.KS", "삼성전자", "Samsung Electronics", "KRW", "korea", "#1428a0", "1mo"),
    ("SKHYNIX", "000660.KS", "SK하이닉스", "SK Hynix", "KRW", "korea", "#ea580c", "1mo"),
    ("HYUNDAI", "005380.KS", "현대차", "Hyundai Motor", "KRW", "korea", "#0369a1", "1mo"),
    # 코인
    ("BTC", "BTC-USD", "비트코인", "Bitcoin", "USD", "crypto", "#f7931a", "1mo"),
    ("ETH", "ETH-USD", "이더리움", "Ethereum", "USD", "crypto", "#6366f1", "1mo"),
]

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
}

def fetch_one(item):
    key, ticker, name_ko, name_en, currency, group, color, interval = item
    encoded = urllib.parse.quote(ticker)
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{encoded}"
        f"?interval={interval}&period1={PERIOD1}&period2={PERIOD2}"
    )
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=25) as resp:
        raw = json.loads(resp.read().decode("utf-8"))
    result = raw["chart"]["result"][0]
    gmtoffset = result.get("meta", {}).get("gmtoffset", 0)
    local_tz = timezone(timedelta(seconds=gmtoffset)) if gmtoffset > 0 else timezone.utc
    timestamps = result.get("timestamp", [])
    closes = result["indicators"]["quote"][0].get("close", [])
    min_valid = 900 if key == "USDKRW" else 0.0001
    max_valid = 1800 if key == "USDKRW" else None
    monthly = {}
    for ts, close in zip(timestamps, closes):
        if close is None:
            continue
        val = float(close)
        if val < min_valid or (max_valid is not None and val > max_valid):
            continue
        dt = datetime.fromtimestamp(ts, tz=local_tz)
        ym = f"{dt.year:04d}-{dt.month:02d}"
        monthly[ym] = round(val, 4)

    # Always stamp the current month with the latest live/close regularMarketPrice
    latest_price = result.get("meta", {}).get("regularMarketPrice")
    if latest_price is not None:
        lp = float(latest_price)
        if lp >= min_valid and (max_valid is None or lp <= max_valid):
            monthly[END_YM] = round(lp, 4)

    return key, monthly

def expected_months(start=START_YM, end=END_YM):
    y, m = map(int, start.split("-"))
    ey, em = map(int, end.split("-"))
    out = []
    while (y, m) <= (ey, em):
        out.append(f"{y:04d}-{m:02d}")
        m += 1
        if m > 12:
            m = 1
            y += 1
    return out

def format_en_ym(ym):
    y, m = ym.split("-")
    names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return f"{names[int(m) - 1]} {y}"

def main():
    months = expected_months()
    print(f"Auto target range: {START_YM} ~ {END_YM} ({len(months)} months)")

    raw_data = {}
    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(fetch_one, item): item[0] for item in SYMBOLS}
        for fut in as_completed(futs):
            key, data = fut.result()
            raw_data[key] = data

    fx = {}
    last_fx = None
    for m in months:
        if m in raw_data["USDKRW"]:
            fx[m] = raw_data["USDKRW"][m]
            last_fx = fx[m]
        elif last_fx is not None:
            fx[m] = last_fx
        else:
            raise RuntimeError(f"Missing FX at {m}")
    print(f"FX USDKRW: {len(months)} months (min={min(fx.values()):.1f}, max={max(fx.values()):.1f})")

    assets_output = {}
    for item in SYMBOLS:
        key, ticker, name_ko, name_en, currency, group, color, _ = item
        if key == "USDKRW":
            continue
        prices_krw = []
        prices_usd = []
        first_valid = None
        last_valid_p = None
        missing_after = []
        for m in months:
            p = raw_data[key].get(m)
            if p is None:
                if first_valid is not None:
                    missing_after.append(m)
                    p = last_valid_p
                else:
                    prices_krw.append(None)
                    prices_usd.append(None)
                    continue
            if first_valid is None:
                first_valid = m
            last_valid_p = p
            if currency == "USD":
                prices_usd.append(round(p, 2))
                prices_krw.append(round(p * fx[m], 2))
            else:
                prices_krw.append(round(p, 2))
                prices_usd.append(round(p / fx[m], 2))
        print(f"  {key:9s} ({ticker:9s}): start={first_valid}, missing_filled={len(missing_after)}, latest_usd=${prices_usd[-1]:,.2f}")
        assets_output[key] = {
            "id": key,
            "ticker": ticker,
            "nameKo": name_ko,
            "nameEn": name_en,
            "currency": currency,
            "group": group,
            "color": color,
            "startMonth": first_valid,
            "pricesKrw": prices_krw,
            "pricesUsd": prices_usd,
        }

    kst_now = datetime.now(timezone(timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST")
    payload = {
        "sourceKo": f"Yahoo Finance ({START_YM.replace('-', '.')} ~ {END_YM.replace('-', '.')} 월별 종가 + 당월 매일 최신 시세, 원/달러 환율 반영)",
        "sourceEn": f"Yahoo Finance ({format_en_ym(START_YM)} – {format_en_ym(END_YM)} monthly closes + daily latest price)",
        "generatedAt": kst_now,
        "months": months,
        "fx": [round(fx[m], 2) for m in months],
        "assets": assets_output,
    }

    with open(BASE_DIR / "data.json", "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False)

    with open(BASE_DIR / "data.js", "w", encoding="utf-8") as f:
        f.write("window.MARKET_DATA = ")
        json.dump(payload, f, ensure_ascii=False)
        f.write(";\n")

    print(f"\nDone! Saved {len(assets_output)} assets across {len(months)} months to {BASE_DIR}")

if __name__ == "__main__":
    main()
