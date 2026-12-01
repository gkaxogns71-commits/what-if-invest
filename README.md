# 그때 투자했다면, 지금 얼마일까 (If You Had Invested)

2011년 1월부터의 실제 월별 시세 데이터(Yahoo Finance)로 저축·적금·글로벌 대기업 주식·가상자산의 적립식/거치식 수익률을 시뮬레이션하는 정적 웹 앱입니다.

## 무료 배포 & 매월 자동 갱신 연결 방법 (5분)

1. **GitHub 저장소 생성 후 파일 업로드**
   - `index.html`, `style.css`, `app.js`, `data.js`, `data.json`, `fetch_data.py`, `.gitignore`, `.github/workflows/update-data.yml`을 GitHub 저장소에 푸시합니다. (`backup_v*` 폴더는 `.gitignore`에 의해 자동 제외됩니다.)
2. **무료 호스팅 연결 (Cloudflare Pages 추천)**
   - Cloudflare Pages에서 해당 GitHub 저장소를 연결합니다. (빌드 명령어 비워두기, 출력 폴더 `/`)
   - 즉시 무료 주소(`https://프로젝트명.pages.dev`)가 생성됩니다.
3. **매일 자동 갱신 확인**
   - `.github/workflows/update-data.yml`이 **매일 한국시간 오전 8시(미국장 마감 직후)**에 자동으로 `fetch_data.py`를 실행해 과거 월별 데이터에 **오늘 최신 시세(당월)**를 반영하고 커밋·푸시합니다.
   - 푸시가 발생하면 Cloudflare Pages가 자동으로 사이트를 재배포합니다.
   - GitHub 저장소 `Actions` 탭에서 `Run workflow` 버튼으로 언제든 수동 즉시 갱신도 가능합니다.

## 로컬 수동 갱신
```powershell
py fetch_data.py
```
