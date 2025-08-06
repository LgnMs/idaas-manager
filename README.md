# 用户权限管理系统

基于 Next.js 15 + Ant Design 5 构建的现代化用户权限管理系统，采用树状表格展示用户组织架构。

## ✨ 功能特性

### 🌳 树状组织架构
- **层级展示**：用户组 -> 用户的树状结构
- **展开折叠**：支持展开/折叠查看详细信息
- **智能搜索**：支持按名称、邮箱、角色搜索
- **多维筛选**：按类型、状态、部门筛选

### 👥 用户管理
- **用户信息**：姓名、邮箱、角色、薪资、状态
- **用户组归属**：每个用户归属于特定用户组
- **状态管理**：激活/禁用状态切换
- **批量操作**：支持批量编辑和删除

### 🔐 权限系统
- **权限配置**：用户组关联权限设置
- **权限继承**：用户继承所属用户组权限
- **可视化管理**：直观的权限配置界面
- **权限类型**：用户管理、系统设置、数据导出等

### 📊 数据统计
- **实时统计**：用户组数量��用户总数、激活用户
- **权限统计**：权限配置数量统计
- **可视化展示**：统计卡片和图表展示

## 🚀 技术栈

- **前端框架**：Next.js 15 (App Router)
- **UI 组件库**：Ant Design 5
- **开发语言**：TypeScript
- **样式方案**：Tailwind CSS + Ant Design
- **状态管理**：React Hooks
- **图标库**：@ant-design/icons

## 📦 项目结构

```
src/
├── app/                     # Next.js App Router
│   ├── globals.css         # 全局样式
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 首页
│   └── manager/            # 管理页面
│       ├── layout.tsx      # 管理页面布局
│       └── page.tsx        # 管理页面主体
├── components/             # 组件库
│   ├── ui/                 # 基础UI组件
│   └── manager/            # 管理相关组件
│       ├── tree-table.tsx  # 树状表格
│       ├── create-modal-antd.tsx  # 创建模态框
│       ├── edit-modal-antd.tsx    # 编辑模态框
│       └── delete-modal-antd.tsx  # 删除模态框
├── hooks/                  # 自定义Hooks
│   └── use-manager-data.ts # 数据管理Hook
├── lib/                    # 工具库
│   ├── data.ts            # 数据服务
│   └── utils.ts           # 工具函数
└── types/                  # 类型定义
    └── manager.ts         # 管理相关类型
```

## 🛠️ 安装和运行

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
npm start
```

## 📱 功能使用

### 1. 查看组织架构
- 访问 `/manager` 页面
- 查看树状表格展示的用户组和用户
- 点击展开/折叠按钮查看详细信息

### 2. 创建用户/用户组
- 点击"新建"按钮
- 选择创建用户或用户组
- 填写相关信息并提交

### 3. 编辑信息
- 点击表格中的"编辑"按钮
- 修改用户或用户组信息
- 保存更改

### 4. 删除操作
- 点击表格中的"删除"按钮
- 确认删除操作
- 系统会智能检查删除条件

### 5. 搜索和筛选
- 使用搜索框按关键词搜索
- 使用筛选器按类型、状态筛选
- 实时更新表格显示结果

## 🎨 界面特色

### 现代化设计
- **Ant Design 5**：最新版本的企业级UI组件
- **响应式布局**：支持桌面端和移动端
- **中文界面**：完全中文化的用户界面
- **专业外观**：企业级管理系统设计风格

### 交互体验
- **流畅动画**：页面切换和组件交互动画
- **智能提示**：操作反馈和错误提示
- **键盘支持**：支持键盘快捷操作
- **无障碍访问**：符合无障碍设计标准

## 📊 数据模型

### 用户组 (UserGroup)
```typescript
interface UserGroup {
  id: string
  name: string
  description: string
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}
```

### 用户 (User)
```typescript
interface User {
  id: string
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  joinDate: string
  salary: number
  groupId: string
}
```

### 权限 (Permission)
```typescript
interface Permission {
  id: string
  name: string
  code: string
  description: string
}
```

## 🔧 自定义配置

### 主题配置
在 `src/app/layout.tsx` 中修改 Ant Design 主题：

```typescript
<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#1677ff',
      borderRadius: 6,
      fontSize: 14,
    }
  }}
>
```

### 权限配置
在 `src/lib/data.ts` 中修改权限列表：

```typescript
export const mockPermissions: Permission[] = [
  { id: "1", name: "用户管理", code: "user:manage", description: "管理用户信息" },
  // 添加更多权限...
]
```

## 🚀 部署

### Vercel 部署
```bash
npm run build
# 部署到 Vercel
```

### Docker 部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 更新日志

### v2.0.0 (当前版本)
- ✅ 升级到 Ant Design 5
- ✅ 实现树状表格展示
- ✅ 添加权限管理系统
- ✅ 完整的中文界面
- ✅ 响应式设计优化

### v1.0.0
- ✅ 基础用户管理功能
- ✅ CRUD 操作
- ✅ 基础UI组件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📄 许可证

MIT License

---

**现在你拥有了一个功能完整、界面专业的 Ant Design 树状表格用户权限管理系统！**

🌐 **访问地址**: http://localhost:3001/manager

(ending readme)