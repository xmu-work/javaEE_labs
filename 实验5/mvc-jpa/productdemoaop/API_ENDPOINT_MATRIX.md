# Product Demo AOP API 端点（端口）测试矩阵

## 1. 分析依据

- 数据库脚本：`../conf/mysql/sql/product.sql`
- Controller：`ProductController`、`AdminProductController`
- 既有测试：`ProductControllerTest`、`AdminProductControllerTest`
- 响应包装：`errno=0` 表示成功，`errno=1` 表示创建成功，`errno=4` 表示资源不存在。

数据库核心表及用途：

| 表 | 主键 | 关联字段 | 测试用途 |
| --- | --- | --- | --- |
| `goods_product` | `id` | `shop_id` | 商品主体、店铺归属、增删改查 |
| `goods_onsale` | `id` | `product_id` | 当前销售价格、库存、有效期 |
| `goods_goods` | `id` | `product_id`、`relate_product_id` | 商品关联推荐 |

稳定测试数据：

| 数据 | 用途 |
| --- | --- |
| 商品 `1550`（店 `10`） | 公共端与平台端正常查询，含 `goods_onsale` 与 9 条关联商品 |
| 商品 `1574` | 公共端第二组正常查询，含 6 条关联商品 |
| 商品 `1559` | 按唯一名称搜索 |
| 商品 `1605` | 按唯一名称搜索 |
| 商品 `1580`（店 `1`） | 店铺端修改、删除 |
| 店铺 `2` | 创建商品；既有测试数据中的错误店铺场景 |
| `9999999`/`1550122` | 不存在的商品 |
| `__not_exist_product_name__` | 无匹配结果名称 |

## 2. 既有测试覆盖矩阵

| 编号 | 方法 | 端点 | 场景 | 预期 | 既有测试 |
| --- | --- | --- | --- | --- | --- |
| P-01 | GET | `/products/{id}` | 查询 `1550` | 200；`errno=0`；价格、库存、关联商品正确 | `getProduct1` |
| P-02 | GET | `/products/{id}` | 查询 `1574` | 200；关联商品正确 | `getProduct2` |
| P-03 | GET | `/products/{id}` | 查询不存在商品 | 404 | `getProductGivenNonExistId1/2` |
| P-04 | GET | `/products?name={name}` | 精确名称存在 | 200；1 条结果 | `searchProductByName1/2` |
| P-05 | GET | `/products?name={name}` | 名称不存在 | 200；空数组 | `searchProductByNameGivenNonExistName1/2` |
| A-01 | POST | `/shops/{shopId}/products` | 创建商品后回查 | 201；回查 200 | `createProduct` |
| A-02 | GET | `/shops/{shopId}/products/{id}` | 店铺与商品匹配 | 200 | `getProduct` |
| A-03 | GET | `/shops/{shopId}/products?name={name}` | 店铺内名称搜索 | 200；1 条结果 | `searchProductByName` |
| A-04 | GET | `/shops/{shopId}/products?name={name}` | 错误店铺/无匹配 | 200；空数组 | `searchProductByNameGivenWrongShopId` |
| A-05 | PUT | `/shops/{shopId}/products/{id}` | 修改商品后回查 | 200；字段已更新 | `modiProduct` |
| A-06 | PUT | `/shops/{shopId}/products/{id}` | 修改不存在商品 | 404 | `modiProductGivenNonExistId` |
| A-07 | DELETE | `/shops/{shopId}/products/{id}` | 删除商品后回查 | 200；回查 404 | `delProduct` |
| A-08 | DELETE | `/shops/{shopId}/products/{id}` | 删除不存在商品 | 404 | `delProductGivenNonExistId` |

## 3. Controller 补充后的完整矩阵

优先级：`P0` 为主流程，`P1` 为重要失败路径，`P2` 为协议和边界校验。

| 编号 | 优先级 | 方法 | 端点 | 输入/前置数据 | 预期状态与断言 | 新冒烟测试 |
| --- | --- | --- | --- | --- | --- | --- |
| P-01 | P0 | GET | `/products/{id}` | `id=1550` | 200；`errno=0`；名称、价格、库存 | `publicGetById` |
| P-02 | P1 | GET | `/products/{id}` | `id=1550122` | 404；若响应体存在则 `errno=4` | `publicGetByIdNotFound` |
| P-03 | P2 | GET | `/products/{id}` | `id=abc` | 400；非法数字路径参数 | `publicGetByIdInvalidId` |
| P-04 | P0 | GET | `/products?name={name}` | 精确商品名 `欧利奥草莓味` | 200；`errno=0`；至少 1 条 | `publicSearchByName` |
| P-05 | P1 | GET | `/products?name={name}` | 不存在的名称 | 200；空数组 | `publicSearchByNameNotFound` |
| P-06 | P2 | GET | `/products` | 缺少 `name` | 400；缺少必需请求参数 | `publicSearchWithoutName` |
| A-01 | P0 | POST | `/shops/{shopId}/products` | 店 `2`，合法 JSON，管理员 Token | 201；`errno=1`；返回新 ID | `adminCreateProduct` |
| A-02 | P1 | POST | `/shops/{shopId}/products` | 店 `2`，名称空白 | 400；字段校验失败 | `adminCreateProductWithoutName` |
| A-03 | P2 | POST | `/shops/{shopId}/products` | 店 `2`，非法 JSON | 400；请求体不可读 | `adminCreateProductWithMalformedJson` |
| A-04 | P0 | GET | `/shops/{shopId}/products/{id}` | `shopId=10,id=1550` | 200；`errno=0` | `adminGetById` |
| A-05 | P1 | GET | `/shops/{shopId}/products/{id}` | `shopId=2,id=1550` | 403；资源不属于该店铺 | `adminGetProductFromWrongShop` |
| A-06 | P1 | GET | `/shops/{shopId}/products/{id}` | `id=1550122` | 404；资源不存在 | `adminGetByIdNotFound` |
| A-07 | P0 | GET | `/shops/{shopId}/products?name={name}` | 店 `6`，唯一名称 | 200；`errno=0`；1 条 | `adminSearchByName` |
| A-08 | P1 | GET | `/shops/{shopId}/products?name={name}` | 店 `2`，不存在的名称 | 200；空数组 | `adminSearchByNameNotFound` |
| A-09 | P2 | GET | `/shops/{shopId}/products` | 缺少 `name` | 400；缺少必需请求参数 | `adminSearchWithoutName` |
| A-10 | P0 | PUT | `/shops/{shopId}/products/{id}` | 店 `1`，更新 `1580` | 200；`errno=0` | `adminUpdateProduct` |
| A-11 | P1 | PUT | `/shops/{shopId}/products/{id}` | 更新不存在商品 | 404 | `adminUpdateNotFound` |
| A-12 | P2 | PUT | `/shops/{shopId}/products/{id}` | 非法 JSON | 400 | `adminUpdateWithMalformedJson` |
| A-13 | P0 | DELETE | `/shops/{shopId}/products/{id}` | 删除 `1580` | 200；`errno=0` | `adminDeleteProduct` |
| A-14 | P1 | DELETE | `/shops/{shopId}/products/{id}` | 删除不存在商品 | 404 | `adminDeleteNotFound` |

## 4. 覆盖率补充计划

Controller 的既有正反向测试已覆盖全部 Controller 方法。JaCoCo 基线显示：

- `ProductController`：8/8 行。
- `AdminProductController`：21/21 行。
- `ProductService`：41/41 行，但存在空/非空关联和 `assert` 分支未覆盖。
- `ProductDao`：60/73 行，缺口集中在 `retrieveSimpleProductByName` 与越权异常分支。

因此冒烟测试负责调用真实 Controller 和数据库；另增加 `ProductDao` 定向测试覆盖未被任何端点调用的 `retrieveSimpleProductByName` 的平台/店铺分支，并用 Mockito 测试隔离数据库页数据不足问题。所有写操作测试使用 `@Transactional` 自动回滚，不改变数据库基线数据。

## 5. 最终执行结果

使用 JDK 21 执行 `mvn clean test`：

- 测试总数：48
- 失败/错误/跳过：0/0/0
- `ProductController`：8/8 行，100%
- `AdminProductController`：21/21 行，100%
- `ProductDao`：73/73 行、12/12 分支，均为 100%
- `ProductService`：41/41 行、26/26 分支，均为 100%
- `CloneFactory`：114/114 行、42/42 分支，均为 100%
- JaCoCo 总体行覆盖：265/265，100%
- JaCoCo 总体分支覆盖：80/80，100%

完整的基线与增量分析见 `TEST_COVERAGE_REPORT.md`。
