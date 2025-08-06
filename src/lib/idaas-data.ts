import {
  IDaaSUser,
  IDaaSUserGroup,
  IDaaSPermission,
  IDaaSTreeNode,
  IDaaSStatistics,
  CreateIDaaSUser,
  CreateIDaaSUserGroup,
  UpdateIDaaSUser,
  UpdateIDaaSUserGroup
} from "@/types/idaas"

// 权限数据
export const mockIDaaSPermissions: IDaaSPermission[] = [
  {
    id: "perm-1",
    permissionId: "user:read",
    name: "用户查看",
    description: "查看用户信息",
    resource: "user",
    action: "read",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-2",
    permissionId: "user:write",
    name: "用户管理",
    description: "创建、编辑、删除用户",
    resource: "user",
    action: "write",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-3",
    permissionId: "group:read",
    name: "用户组查看",
    description: "查看用户组信息",
    resource: "group",
    action: "read",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-4",
    permissionId: "group:write",
    name: "用户组管理",
    description: "创建、编辑、删除用户组",
    resource: "group",
    action: "write",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-5",
    permissionId: "permission:read",
    name: "权限查看",
    description: "查看权限信息",
    resource: "permission",
    action: "read",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-6",
    permissionId: "permission:write",
    name: "权限管理",
    description: "分配和管理权限",
    resource: "permission",
    action: "write",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-7",
    permissionId: "audit:read",
    name: "审计日志查看",
    description: "查看审计日志",
    resource: "audit",
    action: "read",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-8",
    permissionId: "profile:read",
    name: "个人信息查看",
    description: "查看个人信息",
    resource: "profile",
    action: "read",
    effect: "allow",
    createdAt: "2024-01-01"
  },
  {
    id: "perm-9",
    permissionId: "profile:write",
    name: "个人信息编辑",
    description: "编辑个人信息",
    resource: "profile",
    action: "write",
    effect: "allow",
    createdAt: "2024-01-01"
  }
]

// 用户组数据
export const mockIDaaSUserGroups: IDaaSUserGroup[] = [
  {
    id: "group-1",
    groupId: "group-001",
    name: "系统管理员",
    description: "系统管理员，拥有所有权限",
    type: "system",
    memberCount: 3,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-15",
    permissions: ["user:read", "user:write", "group:read", "group:write", "permission:read", "permission:write", "audit:read", "profile:read", "profile:write"]
  },
  {
    id: "group-2",
    groupId: "group-002",
    name: "部门管理员",
    description: "部门管理员，拥有部门用户管理权限",
    type: "custom",
    memberCount: 8,
    createdAt: "2024-01-02",
    updatedAt: "2024-01-14",
    permissions: ["user:read", "user:write", "group:read", "profile:read", "profile:write"]
  },
  {
    id: "group-3",
    groupId: "group-003",
    name: "普通用户",
    description: "普通用户，基础访问权限",
    type: "custom",
    memberCount: 156,
    createdAt: "2024-01-03",
    updatedAt: "2024-01-13",
    permissions: ["profile:read", "profile:write"]
  },
  {
    id: "group-4",
    groupId: "group-004",
    name: "审计员",
    description: "审计员，拥有审计查看权限",
    type: "custom",
    memberCount: 5,
    createdAt: "2024-01-04",
    updatedAt: "2024-01-12",
    permissions: ["user:read", "group:read", "audit:read", "profile:read"]
  },
  {
    id: "group-5",
    groupId: "group-005",
    name: "访客用户",
    description: "访客用户，只读权限",
    type: "custom",
    memberCount: 23,
    createdAt: "2024-01-05",
    updatedAt: "2024-01-11",
    permissions: ["profile:read"]
  }
]

// 用户数据
export const mockIDaaSUsers: IDaaSUser[] = [
  {
    id: "user-1",
    userId: "user-001",
    username: "admin",
    displayName: "系统管理员",
    email: "admin@company.com",
    phone: "13800138000",
    status: "active",
    lastLoginTime: "2024-01-15T10:30:00Z",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-15",
    department: "IT部门",
    position: "系统管理员",
    authMethods: ["password"],
    groupIds: ["group-001"]
  },
  {
    id: "user-2",
    userId: "user-002",
    username: "zhangsan",
    displayName: "张三",
    email: "zhangsan@company.com",
    phone: "13800138001",
    status: "active",
    lastLoginTime: "2024-01-15T09:15:00Z",
    createdAt: "2024-01-02",
    updatedAt: "2024-01-14",
    department: "销售部",
    position: "销售经理",
    authMethods: ["password"],
    groupIds: ["group-002"]
  },
  {
    id: "user-3",
    userId: "user-003",
    username: "lisi",
    displayName: "李四",
    email: "lisi@company.com",
    phone: "13800138002",
    status: "active",
    lastLoginTime: "2024-01-14T16:45:00Z",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-13",
    department: "技术部",
    position: "高级工程师",
    authMethods: ["password"],
    groupIds: ["group-003"]
  },
  {
    id: "user-4",
    userId: "user-004",
    username: "wangwu",
    displayName: "王五",
    email: "wangwu@company.com",
    phone: "13800138003",
    status: "inactive",
    createdAt: "2024-01-04",
    updatedAt: "2024-01-12",
    department: "人事部",
    position: "人事专员",
    authMethods: ["password"],
    groupIds: ["group-003"]
  },
  {
    id: "user-5",
    userId: "user-005",
    username: "zhaoliu",
    displayName: "赵六",
    email: "zhaoliu@company.com",
    phone: "13800138004",
    status: "active",
    lastLoginTime: "2024-01-13T14:20:00Z",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-11",
    department: "财务部",
    position: "财务经理",
    authMethods: ["password"],
    groupIds: ["group-002"]
  },
  {
    id: "user-6",
    userId: "user-006",
    username: "qianqi",
    displayName: "钱七",
    email: "qianqi@company.com",
    status: "locked",
    createdAt: "2024-01-06",
    updatedAt: "2024-01-10",
    department: "市场部",
    position: "市场专员",
    authMethods: ["password"],
    groupIds: ["group-003"]
  },
  {
    id: "user-7",
    userId: "user-007",
    username: "sunba",
    displayName: "孙八",
    email: "sunba@company.com",
    phone: "13800138005",
    status: "active",
    lastLoginTime: "2024-01-12T11:30:00Z",
    createdAt: "2024-01-07",
    updatedAt: "2024-01-09",
    department: "审计部",
    position: "审计专员",
    authMethods: ["password"],
    groupIds: ["group-004"]
  },
  {
    id: "user-8",
    userId: "user-008",
    username: "zhoujiu",
    displayName: "周九",
    email: "zhoujiu@company.com",
    status: "active",
    lastLoginTime: "2024-01-11T15:45:00Z",
    createdAt: "2024-01-08",
    updatedAt: "2024-01-08",
    department: "客服部",
    position: "客服代表",
    authMethods: ["password"],
    groupIds: ["group-005"]
  }
]

// 模拟API延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// 将数据转换为树状结构
function convertToIDaaSTreeData(): IDaaSTreeNode[] {
  return IDaaSDataService.userGroups.map(group => ({
    key: group.id,
    id: group.id,
    name: group.name,
    type: 'group' as const,
    description: group.description,
    groupId: group.groupId,
    memberCount: group.memberCount,
    permissions: group.permissions,
    groupType: group.type,
    children: IDaaSDataService.users
      .filter(user => user.groupIds.includes(group.groupId))
      .map(user => ({
        key: user.id,
        id: user.id,
        name: user.displayName,
        type: 'user' as const,
        status: user.status,
        parentId: group.id,
        userId: user.userId,
        username: user.username,
        email: user.email,
        phone: user.phone,
        lastLoginTime: user.lastLoginTime,
        department: user.department,
        position: user.position,
        authMethods: user.authMethods
      }))
  }))
}

// 数据服务类
export class IDaaSDataService {
  static users: IDaaSUser[] = [...mockIDaaSUsers]
  static userGroups: IDaaSUserGroup[] = [...mockIDaaSUserGroups]
  static permissions: IDaaSPermission[] = [...mockIDaaSPermissions]

  // 获取树状数据
  static async getTreeData(): Promise<IDaaSTreeNode[]> {
    await delay(500)
    return convertToIDaaSTreeData()
  }

  // 获取统计信息
  static async getStatistics(): Promise<IDaaSStatistics> {
    await delay(300)
    const activeUsers = this.users.filter(u => u.status === 'active').length
    const inactiveUsers = this.users.filter(u => u.status === 'inactive').length
    const lockedUsers = this.users.filter(u => u.status === 'locked').length
    const systemGroups = this.userGroups.filter(g => g.type === 'system').length
    const customGroups = this.userGroups.filter(g => g.type === 'custom').length
    const todayLogins = Math.floor(Math.random() * 200) + 50
    const monthlyLogins = Math.floor(Math.random() * 5000) + 2000
    
    return {
      totalUsers: this.users.length,
      activeUsers,
      inactiveUsers,
      lockedUsers,
      totalGroups: this.userGroups.length,
      systemGroups,
      customGroups,
      totalPermissions: this.permissions.length,
      todayLogins,
      monthlyLogins,
      averageDailyLogins: Math.round(monthlyLogins / 30)
    }
  }

  // 获取用户列表
  static async getUsers(): Promise<IDaaSUser[]> {
    await delay(300)
    return [...this.users]
  }

  // 获取用户组列表
  static async getUserGroups(): Promise<IDaaSUserGroup[]> {
    await delay(300)
    return [...this.userGroups]
  }

  // 获取权限列表
  static async getPermissions(): Promise<IDaaSPermission[]> {
    await delay(200)
    return [...this.permissions]
  }

  // 创建用户
  static async createUser(data: CreateIDaaSUser): Promise<IDaaSUser> {
    await delay(500)
    const newUser: IDaaSUser = {
      id: `user-${Date.now()}`,
      userId: `user-${Date.now()}`,
      ...data,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    this.users.push(newUser)
    
    // 更新相关用户组的成员数量
    data.groupIds.forEach(groupId => {
      const group = this.userGroups.find(g => g.groupId === groupId)
      if (group) {
        group.memberCount += 1
      }
    })
    
    return newUser
  }

  // 创建用户组
  static async createUserGroup(data: CreateIDaaSUserGroup): Promise<IDaaSUserGroup> {
    await delay(500)
    const newGroup: IDaaSUserGroup = {
      id: `group-${Date.now()}`,
      groupId: `group-${Date.now()}`,
      ...data,
      type: 'custom',
      memberCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    this.userGroups.push(newGroup)
    return newGroup
  }

  // 更新用户
  static async updateUser(data: UpdateIDaaSUser): Promise<IDaaSUser | null> {
    await delay(500)
    const index = this.users.findIndex(u => u.id === data.id)
    if (index === -1) return null

    const oldUser = { ...this.users[index] }
    this.users[index] = {
      ...this.users[index],
      ...data,
      updatedAt: new Date().toISOString().split('T')[0]
    }

    // 如果用户组发生变化，更新相关用户组的成员数量
    if (data.groupIds && JSON.stringify(oldUser.groupIds) !== JSON.stringify(data.groupIds)) {
      // 从旧用户组中移除
      oldUser.groupIds.forEach(groupId => {
        const group = this.userGroups.find(g => g.groupId === groupId)
        if (group && group.memberCount > 0) {
          group.memberCount -= 1
        }
      })
      
      // 添加到新用户组
      data.groupIds.forEach(groupId => {
        const group = this.userGroups.find(g => g.groupId === groupId)
        if (group) {
          group.memberCount += 1
        }
      })
    }

    return this.users[index]
  }

  // 更新用户组
  static async updateUserGroup(data: UpdateIDaaSUserGroup): Promise<IDaaSUserGroup | null> {
    await delay(500)
    const index = this.userGroups.findIndex(g => g.id === data.id)
    if (index === -1) return null

    this.userGroups[index] = {
      ...this.userGroups[index],
      ...data,
      updatedAt: new Date().toISOString().split('T')[0]
    }
    return this.userGroups[index]
  }

  // 删除用户
  static async deleteUser(id: string): Promise<boolean> {
    await delay(500)
    const userIndex = this.users.findIndex(u => u.id === id)
    if (userIndex === -1) return false

    const user = this.users[userIndex]
    
    // 从相关用户组中减少成员数量
    user.groupIds.forEach(groupId => {
      const group = this.userGroups.find(g => g.groupId === groupId)
      if (group && group.memberCount > 0) {
        group.memberCount -= 1
      }
    })

    this.users.splice(userIndex, 1)
    return true
  }

  // 删除用户组
  static async deleteUserGroup(id: string): Promise<boolean> {
    await delay(500)
    const group = this.userGroups.find(g => g.id === id)
    if (!group) return false

    // 检查是否为系统用户组
    if (group.type === 'system') {
      throw new Error("无法删除系统用户组")
    }

    // 检查是否有用户在该组中
    const hasUsers = this.users.some(u => u.groupIds.includes(group.groupId))
    if (hasUsers) {
      throw new Error("无法删除用户组：组内还有用户，请先移除用户")
    }

    const index = this.userGroups.findIndex(g => g.id === id)
    this.userGroups.splice(index, 1)
    return true
  }

  // 通用删除方法
  static async delete(id: string): Promise<boolean> {
    // 尝试删除不同类型的资源
    try {
      if (await this.deleteUser(id)) return true
      if (await this.deleteUserGroup(id)) return true
      return false
    } catch (error) {
      throw error
    }
  }
}