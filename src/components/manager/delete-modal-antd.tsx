"use client"

import React, { useState } from 'react'
import { Modal, Typography, Space, Alert, message } from 'antd'
import { ExclamationCircleOutlined, UserOutlined, TeamOutlined } from '@ant-design/icons'
import { TreeNode } from '@/types/manager'
import { ManagerDataService } from '@/lib/data'

const { Text, Title } = Typography

interface DeleteModalProps {
  open: boolean
  record: TreeNode | null
  onCancel: () => void
  onSuccess: () => void
}

export function DeleteModalAntd({ open, record, onCancel, onSuccess }: DeleteModalProps) {
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    if (!record) return

    try {
      setLoading(true)
      await ManagerDataService.delete(record.id)
      message.success(`${record.type === 'user' ? '用户' : '用户组'}删除成功`)
      onSuccess()
    } catch (error: any) {
      message.error(error.message || '删除失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  if (!record) return null

  const isUser = record.type === 'user'
  const hasChildren = record.children && record.children.length > 0

  return (
    <Modal
      title={
        <Space>
          <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
          确认删除{isUser ? '用户' : '用户组'}
        </Space>
      }
      open={open}
      onOk={handleConfirm}
      onCancel={onCancel}
      confirmLoading={loading}
      okText="确认删除"
      cancelText="取消"
      okButtonProps={{ danger: true }}
      width={500}
    >
      <div style={{ padding: '16px 0' }}>
        <div style={{ marginBottom: 16 }}>
          <Space>
            {isUser ? <UserOutlined /> : <TeamOutlined />}
            <Title level={5} style={{ margin: 0 }}>
              {record.name}
            </Title>
          </Space>
        </div>

        <div style={{ marginBottom: 16 }}>
          <Text>
            您确定要删除这个{isUser ? '用户' : '用户组'}吗？此操作无法撤销。
          </Text>
        </div>

        {!isUser && hasChildren && (
          <Alert
            message="注意"
            description="该用户组下还有用户，请先删除或转移用户后再删除用户组。"
            type="warning"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

        {isUser && (
          <div style={{ backgroundColor: '#f5f5f5', padding: 12, borderRadius: 6 }}>
            <div style={{ marginBottom: 8 }}>
              <Text strong>用户信息：</Text>
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              <div>邮箱：{record.email}</div>
              <div>角色：{record.role}</div>
              <div>状态：{record.status === 'active' ? '激活' : '禁用'}</div>
              {record.salary && <div>薪资：¥{record.salary.toLocaleString()}</div>}
            </div>
          </div>
        )}

        {!isUser && (
          <div style={{ backgroundColor: '#f5f5f5', padding: 12, borderRadius: 6 }}>
            <div style={{ marginBottom: 8 }}>
              <Text strong>用户组信息：</Text>
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>
              <div>描述：{record.description}</div>
              <div>权限���量：{record.permissions?.length || 0} 个</div>
              <div>用户数量：{record.children?.length || 0} 个</div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}