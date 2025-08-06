import { 
  Permission, 
  UserGroup, 
  User, 
  TreeNode, 
  CreateUserGroup, 
  CreateUser, 
  UpdateUserGroup, 
  UpdateUser 
} from "@/types/manager"

// 权限数据
export const mockPermissions: Permission[] = [
  { id: "1", name: "用户管理", code: "user:manage", description: "管理用户信息" },
  { id: "2", name: "用户查看", code: "user:view", description: "查看用户信息" },
  { id: "3", name: "权限管理", code: "permission:manage", description: "管理权限设置" },
  { id: "4", name: "系统设置", code: "system:config", description: "系统配置管理" },
  { id: "5", name: "数据导出", code: "data:export", description: "导出数据" },
  { id: "6", name: "审计日志", code: "audit:view", description: "查看审计日志" },
]

// 用户组数据
export const mockUserGroups: UserGroup[] = [
  {
    id: "group-1",
    name: "管理员组",
    description: "系统管理员，拥有所有权限",
    permissions: mockPermissions,
    createdAt: "2023-01-01",
    updatedAt: "2023-01-01"
  },
  {
    id: "group-2", 
    name: "部门经理组",
    description: "部门经理，拥有部门管理权限",
    permissions: mockPermissions.slice(0, 4),
    createdAt: "2023-01-02",
    updatedAt: "2023-01-02"
  },
  {
    id: "group-3",
    name: "普通员工组", 
    description: "普通员工，基础查看权限",
    permissions: mockPermissions.slice(1, 3),
    createdAt: "2023-01-03",
    updatedAt: "2023-01-03"
  },
  {
    id: "group-4",
    name: "财务组",
    description: "财务部门，拥有财务相关权限",
    permissions: [mockPermissions[1], mockPermissions[4], mockPermissions[5]],
    createdAt: "2023-01-04", 
    updatedAt: "2023-01-04"
  }
]

// 用户数据
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "张三",
    email: "zhangsan@company.com",
    role: "系统管理员",
    status: "active",
    joinDate: "2023-01-15",
    salary: 15000,
    groupId: "group-1"
  },
  {
    id: "user-2", 
    name: "李四",
    email: "lisi@company.com",
    role: "技术总监",
    status: "active",
    joinDate: "2023-02-20",
    salary: 18000,
    groupId: "group-2"
  },
  {
    id: "user-3",
    name: "王五",
    email: "wangwu@company.com", 
    role: "产品经理",
    status: "active",
    joinDate: "2023-03-10",
    salary: 12000,
    groupId: "group-2"
  },
  {
    id: "user-4",
    name: "赵六",
    email: "zhaoliu@company.com",
    role: "前端开发",
    status: "active", 
    joinDate: "2023-04-05",
    salary: 10000,
    groupId: "group-3"
  },
  {
    id: "user-5",
    name: "钱七",
    email: "qianqi@company.com",
    role: "后端开发",
    status: "inactive",
    joinDate: "2023-05-12",
    salary: 11000,
    groupId: "group-3"
  },
  {
    id: "user-6",
    name: "孙八",
    email: "sunba@company.com",
    role: "财务专员",
    status: "active",
    joinDate: "2023-06-18",
    salary: 8000,
    groupId: "group-4"
  },
  {
    id: "user-7",
    name: "周九",
    email: "zhoujiu@company.com", 
    role: "会计",
    status: "active",
    joinDate: "2023-07-22",
    salary: 9000,
    groupId: "group-4"
  }
]

// 模拟API延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// 将数据转换为树状结构
function convertToTreeData(): TreeNode[] {
  return ManagerDataService.userGroups.map(group => ({
    key: group.id,
    id: group.id,
    name: group.name,
    type: 'group' as const,
    description: group.description,
    permissions: group.permissions,
    children: ManagerDataService.users
      .filter(user => user.groupId === group.id)
      .map(user => ({
        key: user.id,
        id: user.id,
        name: user.name,
        type: 'user' as const,
        email: user.email,
        role: user.role,
        status: user.status,
        joinDate: user.joinDate,
        salary: user.salary,
        parentId: group.id
      }))
  }))
}

// 数据服务类
export class ManagerDataService {
  static userGroups: UserGroup[] = [...mockUserGroups]
  static users: User[] = [...mockUsers]

  // 获取树状数据
  static async getTreeData(): Promise<TreeNode[]> {
    await delay(500)
    return convertToTreeData()
  }

  // 获取所有权限
  static async getPermissions(): Promise<Permission[]> {
    await delay(200)
    return [...mockPermissions]
  }

  // 获取所有用户组
  static async getUserGroups(): Promise<UserGroup[]> {
    await delay(300)
    return [...this.userGroups]
  }

  // 获取所有用户
  static async getUsers(): Promise<User[]> {
    await delay(300)
    return [...this.users]
  }

  // 创建用户组
  static async createUserGroup(data: CreateUserGroup): Promise<UserGroup> {
    await delay(500)
    const permissions = mockPermissions.filter(p => data.permissions.includes(p.id))
    const newGroup: UserGroup = {
      id: `group-${Date.now()}`,
      name: data.name,
      description: data.description,
      permissions,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    this.userGroups.push(newGroup)
    return newGroup
  }

  // 创建用户
  static async createUser(data: CreateUser): Promise<User> {
    await delay(500)
    const newUser: User = {
      id: `user-${Date.now()}`,
      ...data,
      joinDate: new Date().toISOString().split('T')[0]
    }
    this.users.push(newUser)
    return newUser
  }

  // 更新用户组
  static async updateUserGroup(data: UpdateUserGroup): Promise<UserGroup | null> {
    await delay(500)
    const index = this.userGroups.findIndex(g => g.id === data.id)
    if (index === -1) return null

    const permissions = data.permissions 
      ? mockPermissions.filter(p => data.permissions!.includes(p.id))
      : this.userGroups[index].permissions

    this.userGroups[index] = {
      ...this.userGroups[index],
      ...data,
      permissions,
      updatedAt: new Date().toISOString().split('T')[0]
    }
    return this.userGroups[index]
  }

  // 更新用户
  static async updateUser(data: UpdateUser): Promise<User | null> {
    await delay(500)
    const index = this.users.findIndex(u => u.id === data.id)
    if (index === -1) return null

    this.users[index] = { ...this.users[index], ...data }
    return this.users[index]
  }

  // 删除用户组（需要先删除组内用户）
  static async deleteUserGroup(id: string): Promise<boolean> {
    await delay(500)
    const hasUsers = this.users.some(u => u.groupId === id)
    if (hasUsers) {
      throw new Error("无法删除用户组：组内还有用户，请先删除或转移用户")
    }

    const index = this.userGroups.findIndex(g => g.id === id)
    if (index === -1) return false

    this.userGroups.splice(index, 1)
    return true
  }

  // 删除用户
  static async deleteUser(id: string): Promise<boolean> {
    await delay(500)
    const index = this.users.findIndex(u => u.id === id)
    if (index === -1) return false

    this.users.splice(index, 1)
    return true
  }

  // 兼容旧接口
  static async getAll(): Promise<TreeNode[]> {
    return this.getTreeData()
  }

  static async create(item: any): Promise<any> {
    if (item.type === 'group' || item.permissions !== undefined) {
      return this.createUserGroup(item)
    } else {
      return this.createUser(item)
    }
  }

  static async update(item: any): Promise<any> {
    if (item.type === 'group' || item.permissions !== undefined) {
      return this.updateUserGroup(item)
    } else {
      return this.updateUser(item)
    }
  }

  static async delete(id: string): Promise<boolean> {
    // 先尝试删除用户，如果不存在则尝试删除用户组
    try {
      const userDeleted = await this.deleteUser(id)
      if (userDeleted) return true
      return await this.deleteUserGroup(id)
    } catch (error) {
      throw error
    }
  }
}