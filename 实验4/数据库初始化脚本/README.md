# 数据库初始化脚本

## MySQL

- `mysql-database.sql` 来自 node1 的 `/root/mysql/sql/database.sql`。它创建数据库 `oomall_demo` 和用户 `demouser`。密码已替换为 `******`。
- `mysql-app-log.sql` 与 MySQL 实现里的 `productdemoaop/src/main/resources/db/log-schema.sql` 相同。应用启动时会执行 classpath 中的那一份，创建 `app_log` 表和索引。

## MongoDB

服务器上没有单独的 MongoDB 初始化脚本。集合 `app_log` 和索引由 MongoDB 实现里的 `AppLogDocument` 声明，应用启动时由 Spring Data 创建。
