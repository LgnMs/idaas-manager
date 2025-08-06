"use client"

import React, { useState, useEffect } from 'react'
import { 
  Modal, 
  Form, 
  Input, 
  Select, 
  Checkbox, 
  message,
  Space,
  Typography,
  Tag
} from 'antd'
import { 
  UserOutlined, 
  TeamOutlined
} from '@ant-design/icons'
import { 
  IDaaSTreeNode,
  UpdateIDaaSUser,
  UpdateIDaaSUserGroup,
  IDaaSUserGroup,
  IDaaSPermission
} from '@/types/idaas'
import { IDaaSDataService } from '@/lib/idaas-data'

const { Option } = Select
const { TextArea } = Input

interface IDaaSEditModalProps {
  open: boolean
  record: IDaaSTreeNode | null
  onCancel: () => void
  onSuccess: () => void
}

export function IDaaSEditModal({ open, record, onCancel, onSuccess }: IDaaSEditModalProps) {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [userGroups, setUserGroups] = useState<IDaaSUserGroup[]>([])
  const [permissions, setPermissions] = useState<IDaaSPermission[]>([])

  // 加载数据并设置表单初始值
  useEffect(() => {
    if (open && record) {
      loadData()
      setFormValues()
    }
  }, [open, record])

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

  const setFormValues = () => {
    if (!record) return

    switch (record.type) {
      case 'user':
        form.setFieldsValue({
          displayName: record.name,
          username: record.username,
          email: record.email,
          phone: record.phone,
          department: record.department,
          position: record.position
        })
        break

      case 'group':
        form.setFieldsValue({
          name: record.name,
          description: record.description,
          permissions: record.permissions || []
        })
        break
    }
  }

  const handleSubmit = async () => {
    if (!record) return

    try {
      const values = await form.validateFields()
      setLoading(true)

      switch (record.type) {
        case 'user':
          const userData: UpdateIDaaSUser = {
            id: record.id,
            username: values.username,
            displayName: values.displayName,
            email: values.email,
            phone: values.phone,
            department: values.department,
            position: values.position,
            groupIds: values.groupIds
          }
          await IDaaSDataService.updateUser(userData)
          message.success('用户更新成功')
          break

        case 'group':
          const groupData: UpdateIDaaSUserGroup = {
            id: record.id,
            name: values.name,
            description: values.description,
            permissions: values.permissions
          }
          await IDaaSDataService.updateUserGroup(groupData)
          message.success('用户组更新成功')
          break
      }

      onSuccess()
    } catch (error) {
      message.error('更新失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  if (!record) return null

  const getModalTitle = () => {
    const icons = {
      user: <UserOutlined />,
      group: <TeamOutlined />
    }
    
    const titles = {
      user: '用户',
      group: '用户组'
    }

    return (
      <Space>
        {icons[record.type]}
        编辑{titles[record.type]}
        <Tag color="blue">{record.name}</Tag>
      </Space>
    )
  }

  return (
    <Modal
      title={getModalTitle()}
      open={open}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={700}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
      >
        {/* 用户特有字段 */}
        {record.type === 'user' && (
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
            >
              <Select
                mode="multiple"
                placeholder="请选择用户组"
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
        )}

        {/* 用户组特有字段 */}
        {record.type === 'group' && (
          <>
            <Form.Item
              name="name"
              label="名称"
              rules={[{ required: true, message: '请输入名称' }]}
            >
              <Input placeholder="请输入名称" />
            </Form.Item>

            <Form.Item
              name="description"
              label="描述"
              rules={[{ required: true, message: '请输入描述' }]}
            >
              <TextArea 
                rows={3} 
                placeholder="请输入描述信息"
                showCount
                maxLength={200}
              />
            </Form.Item>

            <Form.Item
              name="permissions"
              label="权限"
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