"use client"

import React, { useState, useEffect } from 'react'
import { 
  Modal, 
  Form, 
  Input, 
  Select, 
  Radio, 
  Checkbox, 
  message,
  Space,
  Typography
} from 'antd'
import { 
  UserOutlined, 
  TeamOutlined
} from '@ant-design/icons'
import { 
  CreateIDaaSUser,
  CreateIDaaSUserGroup,
  IDaaSUserGroup,
  IDaaSPermission
} from '@/types/idaas'
import { IDaaSDataService } from '@/lib/idaas-data'

const { Option } = Select
const { TextArea } = Input

interface IDaaSCreateModalProps {
  open: boolean
  onCancel: () => void
  onSuccess: () => void
}

export function IDaaSCreateModal({ open, onCancel, onSuccess }: IDaaSCreateModalProps) {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [createType, setCreateType] = useState<'user' | 'group'>('user')
  const [userGroups, setUserGroups] = useState<IDaaSUserGroup[]>([])
  const [permissions, setPermissions] = useState<IDaaSPermission[]>([])

  // 加载数据
  useEffect(() => {
    if (open) {
      loadData()
    }
  }, [open])

  const loadData = async () => {
    try {
      const [userGroupsData, permissionsData] = await Promise.all([
        IDaaSDataService.getUserGroups(),
        IDaaSDataService.getPermissions()
      ])
      setUserGroups(userGroupsData)
      setPermissions(permissionsData)
    } catch (error) {
      message.error('加载数据失败')
    }
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      setLoading(true)

      if (createType === 'user') {
        const userData: CreateIDaaSUser = {
          username: values.username,
          displayName: values.displayName,
          email: values.email,
          phone: values.phone,
          department: values.department,
          position: values.position,
          authMethods: ['password'], // 默认使用密码认证
          groupIds: values.groupIds || []
        }
        await IDaaSDataService.createUser(userData)
        message.success('用户创建成功')
      } else {
        const groupData: CreateIDaaSUserGroup = {
          name: values.name,
          description: values.description,
          permissions: values.permissions || []
        }
        await IDaaSDataService.createUserGroup(groupData)
        message.success('用户组创建成功')
      }

      form.resetFields()
      onSuccess()
    } catch (error) {
      message.error('创建失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    setCreateType('user')
    onCancel()
  }

  const handleTypeChange = (type: 'user' | 'group') => {
    setCreateType(type)
    form.resetFields()
  }

  return (
    <Modal
      title={
        <Space>
          {createType === 'user' ? <UserOutlined /> : <TeamOutlined />}
          创建{createType === 'user' ? '用户' : '用户组'}
        </Space>
      }
      open={open}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={600}
      destroyOnHidden
    >
      <div style={{ marginBottom: 24 }}>
        <Radio.Group 
          value={createType} 
          onChange={(e) => handleTypeChange(e.target.value)}
          style={{ width: '100%' }}
        >
          <Radio.Button value="user" style={{ width: '50%', textAlign: 'center' }}>
            <UserOutlined /> 创建用户
          </Radio.Button>
          <Radio.Button value="group" style={{ width: '50%', textAlign: 'center' }}>
            <TeamOutlined /> 创建用户组
          </Radio.Button>
        </Radio.Group>
      </div>

      <Form
        form={form}
        layout="vertical"
      >
        {/* 用户字段 */}
        {createType === 'user' ? (
          <>
            <Space style={{ width: '100%' }}>
              <Form.Item
                name="username"
                label="用户名"
                rules={[
                  { required: true, message: '请输入用户名' },
                  { pattern: /^[a-zA-Z0-9_-]{3,20}$/, message: '用户名只能包含字母、数字、下划线和连字符，长度3-20位' }
                ]}
                style={{ width: '200px' }}
              >
                <Input placeholder="用户名" />
              </Form.Item>

              <Form.Item
                name="displayName"
                label="显示名称"
                rules={[{ required: true, message: '请输入显示名称' }]}
                style={{ width: '200px' }}
              >
                <Input placeholder="显示名称" />
              </Form.Item>
            </Space>

            <Space style={{ width: '100%' }}>
              <Form.Item
                name="email"
                label="邮箱"
                rules={[
                  { required: true, message: '请输入邮箱' },
                  { type: 'email', message: '请输入有效的邮箱地址' }
                ]}
                style={{ width: '200px' }}
              >
                <Input placeholder="邮箱地址" />
              </Form.Item>

              <Form.Item
                name="phone"
                label="手机号"
                rules={[
                  { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }
                ]}
                style={{ width: '200px' }}
              >
                <Input placeholder="手机号" />
              </Form.Item>
            </Space>

            <Space style={{ width: '100%' }}>
              <Form.Item
                name="department"
                label="部门"
                style={{ width: '200px' }}
              >
                <Input placeholder="部门" />
              </Form.Item>

              <Form.Item
                name="position"
                label="职位"
                style={{ width: '200px' }}
              >
                <Input placeholder="职位" />
              </Form.Item>
            </Space>

            <Form.Item
              name="groupIds"
              label="用户组"
              rules={[{ required: true, message: '请选择至少一个用户组' }]}
            >
              <Select
                mode="multiple"
                placeholder="请选择用户组"
                showSearch
                filterOption={(input, option) =>
                  (option?.children as string)?.toLowerCase().includes(input.toLowerCase())
                }
              >
                {userGroups.map(group => (
                  <Option key={group.groupId} value={group.groupId}>
                    <Space>
                      {group.type === 'system' ? '🔒' : '👥'}
                      {group.name}
                    </Space>
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </>
        ) : (
          <>
            {/* 用户组字段 */}
            <Form.Item
              name="name"
              label="用户组名称"
              rules={[{ required: true, message: '请输入用户组名称' }]}
            >
              <Input placeholder="请输入用户组名称" />
            </Form.Item>

            <Form.Item
              name="description"
              label="描述"
              rules={[{ required: true, message: '请输入描述' }]}
            >
              <TextArea 
                rows={3} 
                placeholder="请输入用户组描述"
                showCount
                maxLength={200}
              />
            </Form.Item>

            <Form.Item
              name="permissions"
              label="权限配置"
              rules={[{ required: true, message: '请选择至少一个权限' }]}
            >
              <Checkbox.Group style={{ width: '100%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {permissions.map(permission => (
                    <Checkbox key={permission.permissionId} value={permission.permissionId}>
                      <div>
                        <div style={{ fontWeight: 500 }}>{permission.name}</div>
                        <div style={{ fontSize: '12px', color: '#666' }}>
                          {permission.description}
                        </div>
                      </div>
                    </Checkbox>
                  ))}
                </div>
              </Checkbox.Group>
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  )
}