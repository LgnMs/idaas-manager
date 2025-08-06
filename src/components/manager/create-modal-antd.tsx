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
import { CreateUser, CreateUserGroup, Permission, UserGroup } from '@/types/manager'
import { ManagerDataService } from '@/lib/data'

const { Option } = Select
const { TextArea } = Input
const { Title } = Typography

interface CreateModalProps {
  open: boolean
  onCancel: () => void
  onSuccess: () => void
}

export function CreateModalAntd({ open, onCancel, onSuccess }: CreateModalProps) {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [createType, setCreateType] = useState<'user' | 'group'>('user')
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [userGroups, setUserGroups] = useState<UserGroup[]>([])

  // 加载权限和用户组数据
  useEffect(() => {
    if (open) {
      loadData()
    }
  }, [open])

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

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      setLoading(true)

      if (createType === 'user') {
        const userData: CreateUser = {
          name: values.name,
          email: values.email,
          role: values.role,
          status: values.status,
          salary: values.salary,
          groupId: values.groupId
        }
        await ManagerDataService.createUser(userData)
        message.success('用户创建成功')
      } else {
        const groupData: CreateUserGroup = {
          name: values.name,
          description: values.description,
          permissions: values.permissions || []
        }
        await ManagerDataService.createUserGroup(groupData)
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
          {createType === 'user' ? '创建用户' : '创建用户组'}
        </Space>
      }
      open={open}
      onOk={handleSubmit}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={600}
      destroyOnClose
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
        initialValues={{
          status: 'active',
          salary: 8000
        }}
      >
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true, message: '请输入名称' }]}
        >
          <Input placeholder={`请输入${createType === 'user' ? '用户' : '用户组'}名称`} />
        </Form.Item>

        {createType === 'user' ? (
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