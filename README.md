# Database Management Lab

輔仁大學資訊管理學系｜資料庫管理互動式教學平台

An interactive teaching and experimentation platform for university-level database management courses.

## Available experiment
- [Data Center Lab V1.0](experiments/data-center/): hardware configuration, distributed storage, replication, failure and recovery.

## Deployment
1. Extract the ZIP. Upload its contents to the repository root (not the ZIP itself).
2. Keep the existing LICENSE if you have one. Replace the default README with this file if desired.
3. In Settings → Pages, select Deploy from a branch, main, / (root), then Save.
4. Open the published website and launch Data Center Lab.

## Notes
The simulator is a standalone teaching model, not a real Hadoop cluster or hardware benchmark. No backend, Firebase or live classroom synchronization is included. Export experiment records before leaving the page. Planned modules shown on the homepage are not yet implemented.

## Structure
```
index.html
.nojekyll
README.md
assets/css/style.css
experiments/data-center/index.html
```
