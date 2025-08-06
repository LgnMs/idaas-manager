// 用户权限管理相关类型定义

// 认证方式（保留但简化）
export type AuthMethod = 'password'

// 用户信息
export interface IDaaSUser {
  id: string
  userId: string // 用户ID
  username: string
  displayName: string
  email: string
  phone?: string
  status: 'active' | 'inactive' | 'locked'
  lastLoginTime?: string
  createdAt: string
  updatedAt: string
  department?: string
  position?: string
  avatar?: string
  authMethods: AuthMethod[]
  groupIds: string[] // 所属用户组ID
}

// 用户组信息
export interface IDaaSUserGroup {
  id: string
  groupId: string // 用户组ID
  name: string
  description: string
  type: 'system' | 'custom'
  memberCount: number
  createdAt: string
  updatedAt: string
  permissions: string[] // 权限列表
}

// 权限信息
export interface IDaaSPermission {
  id: string
  permissionId: string // 权限ID
  name: string
  description: string
  resource: string // 资源
  action: string // 操作
  effect: 'allow' | 'deny'
  createdAt: string
}

// 树状节点类型（用于表格显示）
export interface IDaaSTreeNode {
  key: string
  id: string
  name: string
  type: 'group' | 'user'
  status?: string
  description?: string
  children?: IDaaSTreeNode[]
  parentId?: string
  // 用户相关
  userId?: string
  username?: string
  email?: string
  phone?: string
  lastLoginTime?: string
  department?: string
  position?: string
  authMethods?: AuthMethod[]
  // 用户组相关
  groupId?: string
  memberCount?: number
  permissions?: string[]
  groupType?: 'system' | 'custom'
}

// 创建用户
export interface CreateIDaaSUser {
  username: string
  displayName: string
  email: string
  phone?: string
  department?: string
  position?: string
  authMethods: AuthMethod[]
  groupIds: string[]
}

// 创建用户组
export interface CreateIDaaSUserGroup {
  name: string
  description: string
  permissions: string[]
}

// 更新接口
export interface UpdateIDaaSUser extends Partial<CreateIDaaSUser> {
  id: string
}

export interface UpdateIDaaSUserGroup extends Partial<CreateIDaaSUserGroup> {
  id: string
}

// 统计信息
export interface IDaaSStatistics {
  totalUsers: number
  activeUsers: number
  inactiveUsers: number
  lockedUsers: number
  totalGroups: number
  systemGroups: number
  customGroups: number
  totalPermissions: number
  todayLogins: number
  monthlyLogins: number
  averageDailyLogins: number
}

// 兼容旧接口
export type IDaaSItem = IDaaSTreeNode
export type CreateIDaaSItem = CreateIDaaSUser | CreateIDaaSUserGroup
export type UpdateIDaaSItem = UpdateIDaaSUser | UpdateIDaaSUserGroup