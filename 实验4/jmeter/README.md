# 日志读写 JMeter 测试（MySQL / MongoDB 共用）

`WriteLog.jmx` 和 `ReadLog.jmx` 对 MySQL 与 MongoDB 实现完全相同。

仅需切换目标 host 和端口：

```bash
# MySQL（productdemoaop）
jmeter -n -t WriteLog.jmx -Jhostname=target -Jport=8080
jmeter -n -t ReadLog.jmx  -Jhostname=target -Jport=8080

# MongoDB（order）
jmeter -n -t WriteLog.jmx -Jhostname=target -Jport=18081
jmeter -n -t ReadLog.jmx  -Jhostname=target -Jport=18081
```

线程、爬升和循环参数也可以通过 `-Jthread`、`-Jramp`、`-Jloop` 覆盖。
