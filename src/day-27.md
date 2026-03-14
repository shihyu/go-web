# Day 27 | CI/CD 的導入 - 概念篇

原文連結：[Day 27 | CI/CD 的導入 - 概念篇](https://ithelp.ithome.com.tw/articles/10240358)

在這個到處都是敏捷開發的時代，常常會聽到`CI/CD`這類的名詞出現，那麼他們到底是什麼呢，就讓我們好好來探討一下。

## 情境

相信有許多朋友在職場上會遇到以下的問題

### 跟同事一起開發的功能到後來不曉得是哪個錯誤導致專案順利執行

與同事一起開發同一個功能，在經過無數的 commit 與 push 之後，到了要 merge 的環節發現專案有衝突或是無法編譯，才花費了許多時間排查問題。

### 每次要發版或部署都要手動做

每次都要耗費人力在做一些重複的工作，例如 merge 專案、做單元測試、打包與部署等步驟。

### 每次要將系統上線到 production 都只能祈禱不要出問題

就算在測試環境通過測試，在久久一次需要發佈版本到 prodiction 環境時還是只能跟他賭，看看上線後會不會出現什麼異常，沒有異常最好，有異常要找問題是十分的困難。

---

那麼，以上的問題有什麼比較好的解決方法呢？

有的，可以透過導入`持續整合（CI）與持續交付（CD）`來避免掉上述問題。

## 概念

### 持續整合（Continuous Integration）

#### 解決程式相容性錯誤

配合`git flow`，當每次有 commit 被 push 到對應的 branch 時，都會自動執行`編譯`的動作，這樣的好處在於可以快速了解此次 commit 有沒有問題，有問題的話就可以即時的修正

#### 測試測試再測試

在每次編譯完成後都會執行單元測試，目的在於檢查新功能的邏輯是否有異常，以及舊有功能是否有受到影響等等，透過這樣的確認可以有效地確保軟體品質。

#### 解決問題

- 維持系統一致性
- 快速定位問題點
- 減少人員介入，提升開發效率

### 持續交付（Continuous Delivery）

此流程通常都是接續在`CI`之後，將已經驗證完畢的`code`發佈至`release branch`，這樣的好處在於我們隨時都有一個可以部署至生產區的程式碼。

有人把 CD 也稱作`持續部署（Continuous Deployment）`，跟持續交付的主要差異在於持續部署就是當程式碼測試通過就自動部署至生產區域，而持續交付需要人工的進行部署。

## 小結

透過導入`CI / CD`可以減少開發過程中許多不必要的問題，也同時確保軟體品質不會低落，明天讓我們來講如何架設基礎環境吧！

## 參考

- [https://medium.com/orientebar/ci-cd-%E6%A6%82%E5%BF%B5-1eaf2a0b22ca](https://medium.com/orientebar/ci-cd-%E6%A6%82%E5%BF%B5-1eaf2a0b22ca)
- [https://blog.kennycoder.io/2020/04/07/CI-CD-%E6%8C%81%E7%BA%8C%E6%80%A7%E6%95%B4%E5%90%88-%E9%83%A8%E7%BD%B2-%E5%9B%A0%E7%82%BA%E6%87%B6%EF%BC%8C%E6%89%80%E4%BB%A5%E6%9B%B4%E8%A6%81CI-CD%EF%BC%81%E6%A6%82%E5%BF%B5%E8%AC%9B%E8%A7%A3%EF%BC%81/](https://blog.kennycoder.io/2020/04/07/CI-CD-%E6%8C%81%E7%BA%8C%E6%80%A7%E6%95%B4%E5%90%88-%E9%83%A8%E7%BD%B2-%E5%9B%A0%E7%82%BA%E6%87%B6%EF%BC%8C%E6%89%80%E4%BB%A5%E6%9B%B4%E8%A6%81CI-CD%EF%BC%81%E6%A6%82%E5%BF%B5%E8%AC%9B%E8%A7%A3%EF%BC%81/)
- [https://medium.com/@Bear_/%E4%BB%80%E9%BA%BC%E6%98%AF-ci-cd-72bd5ae571f1](https://medium.com/@Bear_/%E4%BB%80%E9%BA%BC%E6%98%AF-ci-cd-72bd5ae571f1)
