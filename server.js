const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors()); // 允许跨域请求（前端调用后端接口必备）
app.use(bodyParser.json()); // 解析前端发送的JSON数据

// 连接数据库的配置（请修改密码！）
const db = mysql.createConnection({
  host: 'localhost', // 数据库地址（本地）
  user: 'root',      // 数据库用户名（默认root）
  password: '123456', // 替换成你的密码！
  database: 'contact_db' // 刚才创建的数据库名
});

// 测试数据库连接
db.connect(err => {
  if (err) {
    console.error('数据库连接失败：', err);
    return;
  }
  console.log('✅ MySQL 数据库连接成功！');
});

// 1. 获取所有联系人（前端调用这个接口加载列表）
app.get('/api/contacts', (req, res) => {
  db.query('SELECT * FROM contacts', (err, results) => {
    if (err) return res.status(500).send('查询失败');
    res.json(results); // 返回联系人列表给前端
  });
});

// 2. 新增联系人（前端添加新联系人时调用）
app.post('/api/contacts', (req, res) => {
  const { name, phone, email } = req.body; // 从前端获取数据
  db.query(
    'INSERT INTO contacts (name, phone, email) VALUES (?, ?, ?)',
    [name, phone, email],
    (err, result) => {
      if (err) return res.status(500).send('新增失败');
      // 返回新增的联系人（包含自动生成的id）
      res.json({ id: result.insertId, name, phone, email });
    }
  );
});

// 3. 更新联系人（前端编辑时调用）
app.put('/api/contacts/:id', (req, res) => {
  const { id } = req.params; // 要更新的联系人id
  const { name, phone, email } = req.body; // 新数据
  db.query(
    'UPDATE contacts SET name=?, phone=?, email=? WHERE id=?',
    [name, phone, email, id],
    (err) => {
      if (err) return res.status(500).send('更新失败');
      res.json({ message: '更新成功' });
    }
  );
});

// 4. 删除联系人（前端删除时调用）
app.delete('/api/contacts/:id', (req, res) => {
  const { id } = req.params; // 要删除的联系人id
  db.query('DELETE FROM contacts WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('删除失败');
    res.json({ message: '删除成功' });
  });
});

// 启动后端服务（端口3000）
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 后端服务已启动：http://localhost:${PORT}`);
});