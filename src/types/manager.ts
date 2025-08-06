export interface Permission {
  id: string
  name: string
  code: string
  description: string
}

// 用户组类型
export interface UserGroup {
  id: string
  name: string
  description: string
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}

// 用户类型
export interface User {
  id: string
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  joinDate: string
  salary: number
  avatar?: string
  groupId: string // 所属用户组ID
}

// 树状节点类型（用于表格显示）
export interface TreeNode {
  key: string
  id: string
  name: string
  type: 'group' | 'user'
  email?: string
  role?: string
  status?: "active" | "inactive"
  joinDate?: string
  salary?: number
  avatar?: string
  permissions?: Permission[]
  description?: string
  children?: TreeNode[]
  parentId?: string
}

// 创建用户组
export interface CreateUserGroup {
  name: string
  description: string
  permissions: string[] // 权限ID数组
}

// 创建用户
export interface CreateUser {
  name: string
  email: string
  role: string
  status: "active" | "inactive"
  salary: number
  groupId: string
}

// 更新用户组
export interface UpdateUserGroup extends Partial<CreateUserGroup> {
  id: string
}

// 更新用户
export interface UpdateUser extends Partial<CreateUser> {
  id: string
}

// 兼容旧的接口名称
export type ManagerItem = TreeNode
export type CreateManagerItem = CreateUser | CreateUserGroup
export type UpdateManagerItem = UpdateUser | UpdateUserGroup