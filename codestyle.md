# 后端代码风格规范（codestyle.md）

## 1. 规范参考
本规范主要参考以下业界公认标准：
- **Google JavaScript 风格指南**：[https://google.github.io/styleguide/jsguide.html](https://google.github.io/styleguide/jsguide.html)
- **Node.js 官方开发指南**：[https://nodejs.org/en/docs/guides/nodejs-best-practices/](https://nodejs.org/en/docs/guides/nodejs-best-practices/)
- **RESTful API 设计规范**：[https://restfulapi.net/](https://restfulapi.net/)


## 2. 命名规范
### 2.1 变量与函数
- 变量/函数名使用 **驼峰命名法（camelCase）**，如 `userService`、`fetchUserData()`
- 布尔类型变量建议前缀 `is`/`has`/`can`，如 `isValid`、`hasPermission`

### 2.2 类与构造函数
- 类名/构造函数使用 **帕斯卡命名法（PascalCase）**，如 `UserController`、`DbConnector`

### 2.3 常量与配置
- 常量名使用 **全大写+下划线分隔**，如 `MAX_RETRY_COUNT`、`DB_CONNECTION_TIMEOUT`
- 配置项 key 统一使用小写，如 `database.host`、`server.port`

### 2.4 数据库相关
- 表名/字段名使用 **蛇形命名法（snake_case）**，如 `user_profile` 表、`created_at` 字段
- 索引名以 `idx_` 为前缀，如 `idx_user_email`


## 3. 代码格式
- 缩进使用 **4 个空格**（禁止使用 Tab）
- 每行代码长度不超过 **100 字符**，超长时在运算符后换行
- 函数/类定义前后保留 **1 个空行**，逻辑块之间保留 **1 个空行**
- 语句结尾必须加分号（`;`）
- 花括号 `{` 不单独换行，如：
  ```javascript
  // 推荐
  function formatData(data) {
      return processedData;
  }

  // 不推荐
  function formatData(data)
  {
      return processedData;
  }
 ## 4. 函数与方法
 - 函数参数不超过 5 个，过多时使用对象封装：
 - javascript
 - 运行
// 推荐
 function createUser(options) {
    const { name, age, email, address } = options;
 }

 // 不推荐
 function createUser(name, age, email, province, city, street) {}
函数长度不超过 80 行，过长时拆分为工具函数
异步函数必须显式处理错误（try/catch 或 .catch()）：
javascript
运行
// 推荐
async function getUser(id) {
    try {
        return await db.query('SELECT * FROM users WHERE id = ?', [id]);
    } catch (err) {
        logger.error(`获取用户失败: ${err.message}`);
        throw new Error('数据库查询错误');
    }
}
5. 数据库操作
所有 SQL 查询必须使用 参数化查询 防止注入：
javascript
运行
// 推荐
const sql = 'SELECT * FROM users WHERE name = ?';
const result = await db.execute(sql, [userName]);

// 不推荐（危险）
const sql = `SELECT * FROM users WHERE name = '${userName}'`; // 存在注入风险
数据库连接使用 连接池 管理，避免频繁创建连接
复杂查询建议使用 视图（View） 或 ORM 框架（如 Sequelize）
6. API 设计规范
接口路径使用 小写 + 短横线分隔，如 /api/user-profiles
HTTP 方法语义：
GET：查询资源
POST：创建资源
PUT：全量更新资源
DELETE：删除资源
响应格式统一为：
javascript
运行
// 成功响应
{
    "code": 0,
    "message": "操作成功",
    "data": { /* 业务数据 */ }
}

// 错误响应
{
    "code": 1001,
    "message": "参数错误",
    "data": null
}
7. 注释规范
类 / 函数必须添加 文档注释，说明功能、参数、返回值：
javascript
运行
/**
 * 根据ID查询用户信息
 * @param {number} userId - 用户ID（必填）
 * @returns {Promise<Object>} 用户信息对象
 * @throws {Error} 当userId不存在时抛出错误
 */
async function getUserById(userId) {}
复杂逻辑添加 行内注释，说明设计思路
临时注释使用 // TODO: 内容 或 // FIXME: 内容 并注明处理人
8. 工具与校验
使用 ESLint 配置规则：eslint-config-google
使用 Prettier 自动格式化代码
提交代码前执行 npm run lint 确保规范符合要求
plaintext

### 使用说明：
1. 将上述内容保存为 `codestyle.md`，放在后端项目根目录
2. 团队成员开发前阅读并遵循该规范
3. 可根据项目实际技术栈（如 Java/Python）调整语言相关细节