# 实验五：WebFlux + R2DBC 与 Spring MVC + JPA 多表查询性能对比

本目录包含实验五两个对照程序及压测脚本。现有测试报告和 JMeter 原始数据也保留在本目录中。

## 目录说明

| 目录 | 说明 |
| --- | --- |
| `mvc-jpa/` | Spring MVC + Spring Data JPA + Druid 基线程序 |
| `webflux-r2dbc/productdemo-webflux-r2dbc/` | Spring WebFlux + Spring Data R2DBC 对照程序 |
| `mvc-jpa/jmeter/` | 多表接口压测 JMX、CSV 数据和 JMeter 命令脚本 |
| `mvc-jpa/conf/mysql/sql/` | 实验数据库初始化 SQL |
| `jmeter测试报告/` | 负载测试、压力测试的 JTL、HTML 报告和截图 |

## 对照接口

压测使用多表商品详情接口：

```http
GET /products/{id}
```

两个实现均读取 `goods_product`、`goods_onsale` 和 `goods_goods` 三张表，约执行 4 次查询，并返回相同的商品、活动价格和关联商品信息。

## 统一配置

- `mvc-jpa/productdemoaop/src/main/resources/application.yaml`：Druid `max-active: 100`
- `webflux-r2dbc/productdemo-webflux-r2dbc/src/main/resources/application.yaml`：R2DBC `max-size: 100`
- 测试时两版顺序部署在同一应用节点，避免同时占用 CPU、内存和数据库连接。
- 所有 JMeter 用例均使用有限循环，`LoopController.continue_forever` 为 `false`。

## 构建

需要 JDK 21 和 Maven。

### Spring MVC + JPA

```bash
cd mvc-jpa
mvn clean package -DskipTests
```

### Spring WebFlux + R2DBC

```bash
cd webflux-r2dbc/productdemo-webflux-r2dbc
mvn clean package -DskipTests
```

## 运行

初始化数据库后，先启动 MySQL，再按测试顺序只启动其中一个应用。

WebFlux 版本可通过环境变量配置数据库连接：

```bash
export DB_HOST=127.0.0.1
export DB_PORT=3306
export DB_NAME=oomall_demo
export DB_USERNAME=demouser
export DB_PASSWORD=123456
export SERVER_PORT=8080

java -jar target/productdemo-webflux-r2dbc-0.0.1-SNAPSHOT.jar
```

MVC 版本中的数据库地址、用户名、密码和连接池参数位于 `productdemoaop/src/main/resources/application.yaml`，或通过 Spring Boot 启动参数覆盖。

## 有限循环压测

压测参数统一写成 `T-R-L`：

- `T`：线程数；
- `R`：ramp-up 秒数；
- `L`：每个线程的有限循环次数。

等价 JMeter 命令：

```bash
jmeter -n \
  -t ReadProduct.jmx \
  -Jthread.num=500 \
  -Jrampup.period=10 \
  -Jloop.count=10 \
  -l result.jtl \
  -e -o report
```

不要设置无限循环。每次运行请使用新的 JTL 和 HTML 报告输出名称。

Prometheus 中实验五的应用机 CPU 查询为：

```promql
node:cpu_usage_percent{instance="172.31.8.71:9100"}
```
