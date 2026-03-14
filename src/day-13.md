# Day13 | log 輸出的重要性

原文連結：[Day13 | log 輸出的重要性](https://ithelp.ithome.com.tw/articles/10236384)

今天來不及了ＱＱ，先把架構寫好上傳了QQ

要寫出一個好的系統，必須要設計一個好的 log 輸出機制，例如在錯誤的時候需要輸出什麼樣格式的 log，在正確運行的時候應該輸出什麼等等，今天就讓我們來聊聊關於 log 的一些事項吧

## 什麼是 log

## log 輸出級別設計

### Debug

### Info

### Warn

### Fatal

### Panic

## 實作

### go-logger

#### 安裝

```bash
go get -u https://github.com/codingXiang/go-logger
```

#### 匯入

```cpp
import "github.com/codingXiang/go-logger"
```

```lua
log:
  level: "debug"
  format: "json"
  path: "log"
  filename: "ops.log"
```
