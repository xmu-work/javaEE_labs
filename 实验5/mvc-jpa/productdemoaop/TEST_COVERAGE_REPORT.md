# Controller 冒烟测试与 JaCoCo 覆盖率分析

## 1. 执行环境

- JDK：Corretto 21.0.9
- Maven：Apache Maven 3.9.9
- Spring Boot：4.1.1
- 数据库：`oomall_demo`
- 命令：`mvn clean test`

测试使用的写操作均由 `@Transactional` 回滚。冒烟测试使用数据库中稳定的 `1550`、`1559`、`1574`、`1580` 等基线数据。

## 2. 基线

新增测试前共有 16 个测试，全部通过。

| 类 | 行覆盖 | 行覆盖率 | 分支覆盖 |
| --- | ---: | ---: | ---: |
| `ProductController` | 8/8 | 100.0% | 无分支 |
| `AdminProductController` | 21/21 | 100.0% | 无分支 |
| `ProductService` | 41/41 | 100.0% | 14/26 |
| `ProductDao` | 60/73 | 82.2% | 7/12 |
| `OnSaleDao` | 5/5 | 100.0% | 无分支 |
| `ProductDemoAOPApplication` | 1/3 | 33.3% | 无分支 |
| `CloneFactory`（依赖代码） | 86/114 | 75.4% | 13/42 |
| 全部类 | 222/265 | 83.8% | 34/80 |

主要缺口：

- `ProductDao.retrieveSimpleProductByName` 未被任何现有测试或 Controller 路径调用。
- 店铺归属异常分支 `RESOURCE_ID_OUTSCOPE` 未覆盖。
- 缺少缺少参数、非法数字、非法 JSON、字段校验等协议级测试。
- 正反向 Controller 场景均已存在，但端点和预期没有集中索引，难以检查完整性和重复性。

## 3. 新增测试

### ControllerSmokeTest

新增 20 个真实 Spring Boot + MockMvc + MySQL 冒烟测试，覆盖矩阵中的 20 个端点场景：

- 公共端查询、搜索、资源不存在、非法 ID、缺少参数。
- 店铺端创建、查询、搜索、修改、删除。
- 店铺越权查询。
- 创建字段校验和非法 JSON。
- 修改、删除不存在资源。

### ProductDaoCoverageTest

新增 3 个定向测试：

- 平台用户走 `findByName` 分支。
- 店铺用户走 `findByShopIdAndName` 分支。
- 跨店铺访问抛出 `BusinessException`。

Mockito 用于稳定返回第二页商品，避免依赖数据库名称搜索结果是否超过 100 条。

### ProductServiceCoverageTest

新增 3 个参数保护测试，覆盖以下方法的空参数分支：

- 两个单商品查询方法。
- 两个商品搜索方法。
- 创建、修改、删除方法。

同时验证参数校验失败时不会调用 `ProductDao`。

### ProductDemoAOPApplicationTest

使用 Mockito static mock 验证 `main` 正确委托给 `SpringApplication.run`，不实际启动服务器。

### CloneFactoryCoverageTest

新增 5 个生成代码分支测试：

- `OnSale` 的全部非空字段复制。
- `OnSale` 的全部空字段跳过。
- `Product` 的全部非空字段复制。
- `Product` 的全部空字段跳过。
- 生成类实例化。

## 4. 最终结果

新增测试后共有 48 个测试，全部通过。

| 类 | 行覆盖 | 行覆盖率 | 分支覆盖 |
| --- | ---: | ---: | ---: |
| `ProductController` | 8/8 | 100.0% | 无分支 |
| `AdminProductController` | 21/21 | 100.0% | 无分支 |
| `ProductService` | 41/41 | 100.0% | 26/26 |
| `ProductDao` | 73/73 | 100.0% | 12/12 |
| `OnSaleDao` | 5/5 | 100.0% | 无分支 |
| `ProductDemoAOPApplication` | 3/3 | 100.0% | 无分支 |
| `CloneFactory`（生成代码） | 114/114 | 100.0% | 42/42 |
| 全部类 | 265/265 | 100.0% | 80/80 |

变化：

- 测试数量：16 → 48。
- 总行覆盖：222/265（83.8%）→ 265/265（100.0%）。
- 总分支覆盖：34/80（42.5%）→ 80/80（100.0%）。
- 总指令覆盖：1,104/1,246（88.6%）→ 1,246/1,246（100.0%）。
- `ProductDao` 行覆盖：60/73（82.2%）→ 73/73（100.0%）。
- `ProductDao` 分支覆盖：7/12（58.3%）→ 12/12（100.0%）。
- `ProductService` 分支覆盖：14/26（53.8%）→ 26/26（100.0%）。
- `ProductDemoAOPApplication` 行覆盖：1/3（33.3%）→ 3/3（100.0%）。
- `CloneFactory` 行覆盖：86/114（75.4%）→ 114/114（100.0%）。
- `CloneFactory` 分支覆盖：13/42（31.0%）→ 42/42（100.0%）。
- Controller 两类共 29 行继续保持 100%，新增场景主要增强错误路径和协议契约验证。

## 5. 剩余缺口

当前 JaCoCo 统计范围内没有遗漏的指令、行或分支。Maven 仍会输出 `core` POM 中 `spring-boot-starter-aspectj` 缺少版本的模型警告，但本次不影响编译、测试或 JaCoCo 报告生成。

## 6. JaCoCo 产物

- HTML：`target/site/jacoco/index.html`
- CSV：`target/site/jacoco/jacoco.csv`
- XML：`target/site/jacoco/jacoco.xml`
