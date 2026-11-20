# 实验四：MySQL 与 MongoDB 日志读写

两套实现都从编译机 `/root/spring-fundamentals` 取来，对应现在部署的日志服务。配置和脚本里的数据库密码、Druid 监控密码、MySQL root 密码已替换为 `******`。使用前换成自己的密码，不要把真实密码提交回仓库。

| 目录 | 内容 |
| --- | --- |
| [mysql/](mysql/) | Spring Data JPA / MySQL 实现。父工程是 `SpringAOP`，日志接口在 `productdemoaop` 的 `log` 包。`core` 和 `clonefactory` 是这个工程原有的依赖，一起保留才能按服务器上的方式编译。 |
| [mongodb/](mongodb/) | Spring Data MongoDB 实现。这是服务器上的 `order` 工程，日志接口在 `log` 包。 |
| [数据库初始化脚本/](数据库初始化脚本/) | MySQL 建库脚本和 `app_log` 建表脚本。 |
| [jmeter/](jmeter/) | 两套实现共用的 `WriteLog.jmx`、`ReadLog.jmx` 和原来的运行说明。 |

日志接口两边相同：`POST /api/logs` 写一条，`GET /api/logs` 按 `level`、`from`、`to`、`page`、`size` 分页查询。JMeter 只改主机和端口。

## MySQL

1. 执行 `数据库初始化脚本/mysql-database.sql`，创建数据库 `oomall_demo` 和用户 `demouser`。脚本里的密码是占位符。
2. 表 `app_log` 由应用启动时执行 `mysql/productdemoaop/src/main/resources/db/log-schema.sql`。同一份脚本放在 `数据库初始化脚本/mysql-app-log.sql`。
3. 在 `application.yaml` 和 `Dockerfile` 里填上数据库密码。默认连接 `mysql:3306/oomall_demo`。
4. 编译需要 JDK 21 和 Maven。父工程把 `clonefactory` 固定为 `0.0.1-SNAPSHOT`，而 `mysql/clonefactory/pom.xml` 自己的版本是 `0.0.2`。这两处都保持服务器上的原样。本地仓库里需要有 `0.0.1-SNAPSHOT` 之后，再在 `mysql` 目录执行：

```bash
mvn -pl productdemoaop -am package -DskipTests
```

## MongoDB

服务器上没有单独的 MongoDB 初始化脚本。应用连接 `mongo:27017` 的数据库 `oomall_demo`，集合名是 `app_log`。索引写在 `AppLogDocument` 上，由 Spring Data 在启动时创建：`idx_app_log_created_at`、`idx_app_log_level_created_at`。

```bash
cd mongodb
mvn package -DskipTests
```

这个工程的 `pom.xml` 指定 Java 17。容器内端口是 8080。当前集群把该服务发布在 `18081`。

## JMeter

测试计划在 [jmeter/README.md](jmeter/README.md)。MySQL 用端口 `8080`，MongoDB 用端口 `18081`。线程数、爬升时间和循环次数用 `-Jthread`、`-Jramp`、`-Jloop` 覆盖。
