"use client"

import React, { useState, useEffect } from 'react'
import { 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber, 
  Radio, 
  Checkbox, 
  message,
  Divider,
  Space,
  Typography
} from 'antd'
import { UserOutlined, TeamOutlined } from '@ant-design/icons'
import { TreeNode, Permission, UserGroup, UpdateUser, UpdateUserGroup } from '@/types/manager'
import { ManagerDataService } from '@/lib/data'

const { Option } = Select
const { TextArea } = Input
const { Title } = Typography

interface EditModalProps {
  open: boolean
  record: TreeNode | null
  onCancel: () => void
  onSuccess: () => void
}

export function EditModalAntd({ open, record, onCancel, onSuccess }: EditModalProps) {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [userGroups, setUserGroups] = useState<UserGroup[]>([])

  // 加载数据并设置表单初始值
  useEffect(() => {
    if (open && record) {
      loadData()
      setFormValues()
    }
  }, [open, record])

  const loadData = async () => {
    try {
      const [permissionsData, userGroupsData] = await Promise.all([
        ManagerDataService.getPermissions(),
        ManagerDataService.getUserGroups()
      ])
      setPermissions(permissionsData)
      setUserGroups(userGroupsData)
    } catch (error) {
      message.error('加载数据失败')
    }
  }

  const setFormValues = () => {
    if (!record) return

    if (record.type === 'user') {
      form.setFieldsValue({
        name: record.name,
        email: record.email,
        role: record.role,
        status: record.status,
        salary: record.salary,
        groupId: record.parentId
      })
    } else {
      form.setFieldsValue({
        name: record.name,
        description: record.description,
        permissions: record.permissions?.map(p => p.id) || []
      })
    }
  }

  const handleSubmit = async () => {
    if (!record) return

    try {
      const values = await form.validateFields()
      setLoading(true)

      if (record.type === 'user') {
        const userData: UpdateUser = {
          id: record.id,
          name: values.name,
          email: values.email,
          role: values.role,
          status: values.status,
          salary: values.salary,
          groupId: values.groupId
        }
        await ManagerDataService.updateUser(userData)
        message.success('用户更新成功')
      } else {
        const groupData: UpdateUserGroup = {
          id: record.id,
          name: values.name,
          description: values.description,
          permissions: values.permissions || []
        }
        await ManagerDataService.updateUserGroup(groupData)
        message.success('用户组更新成功')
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

  const isUser = record.type === 'user'

  return (
    <Modal
      title={
        <Space>
          {isUser ? <UserOutlined /> : <TeamOutlined />}
          编辑{isUser ? '用户' : '用户组'}
        </Space>
      }
      open={open}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={600}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true, message: '请输入名称' }]}
        >
          <Input placeholder={`请输入${isUser ? '用户' : '用户组'}名称`} />
        </Form.Item>

        {isUser ? (
          <>
            <Form.Item
              name="email"
              label="邮箱"
              rules={[
                { required: true, message: '请输入邮箱' },
                { type: 'email', message: '请输入有效的邮箱地址' }
              ]}
            >
              <Input placeholder="请输入邮箱地址" />
            </Form.Item>

            <Form.Item
              name="role"
              label="角色"
              rules={[{ required: true, message: '请输入角色' }]}
            >
              <Input placeholder="请输入用户角色" />
            </Form.Item>

            <Form.Item
              name="groupId"
              label="所属用户组"
              rules={[{ required: true, message: '请选择用户组' }]}
            >
              <Select placeholder="请选择用户组">
                {userGroups.map(group => (
                  <Option key={group.id} value={group.id}>
                    {group.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="salary"
              label="薪资"
              rules={[{ required: true, message: '请输入薪资' }]}
            >
              <InputNumber
                style={{ width: '100%' }}
                placeholder="请输入薪资"
                min={0}
                formatter={value => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={value => value!.replace(/¥\s?|(,*)/g, '')}
              />
            </Form.Item>

            <Form.Item
              name="status"
              label="状态"
              rules={[{ required: true, message: '请选择状态' }]}
            >
              <Radio.Group>
                <Radio value="active">激活</Radio>
                <Radio value="inactive">禁用</Radio>
              </Radio.Group>
            </Form.Item>
          </>
        ) : (
          <>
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

            <Divider orientation="left">
              <Title level={5} style={{ margin: 0 }}>权限配置</Title>
            </Divider>

            <Form.Item
              name="permissions"
              label="权限"
            >
              <Checkbox.Group style={{ width: '100%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                  {permissions.map(permission => (
                    <Checkbox key={permission.id} value={permission.id}>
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