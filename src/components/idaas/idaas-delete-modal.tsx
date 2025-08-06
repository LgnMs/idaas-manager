"use client"

import React, { useState } from 'react'
import { Modal, Typography, Space, Alert, message, Tag, Descriptions } from 'antd'
import { 
  ExclamationCircleOutlined, 
  UserOutlined, 
  TeamOutlined,
  WarningOutlined,
  InfoCircleOutlined
} from '@ant-design/icons'
import { IDaaSTreeNode } from '@/types/idaas'
import { IDaaSDataService } from '@/lib/idaas-data'

const { Text } = Typography

interface IDaaSDeleteModalProps {
  open: boolean
  record: IDaaSTreeNode | null
  onCancel: () => void
  onSuccess: () => void
}

export function IDaaSDeleteModal({ open, record, onCancel, onSuccess }: IDaaSDeleteModalProps) {
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    if (!record) return

    try {
      setLoading(true)
      await IDaaSDataService.delete(record.id)
      
      const typeNames = {
        user: '用户',
        group: '用户组'
      }
      
      message.success(`${typeNames[record.type]}删除成功`)
      onSuccess()
    } catch (error: any) {
      message.error(error.message || '删除失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  if (!record) return null

  const getTypeIcon = () => {
    const icons = {
      user: <UserOutlined style={{ color: '#13c2c2' }} />,
      group: <TeamOutlined style={{ color: '#fa8c16' }} />
    }
    return icons[record.type]
  }

  const getTypeText = () => {
    const typeMap = {
      user: '用户',
      group: '用户组'
    }
    return typeMap[record.type]
  }

  const getStatusTag = () => {
    if (!record.status) return null

    const statusConfig = {
      active: { color: 'success', text: '活跃' },
      inactive: { color: 'default', text: '非活跃' },
      locked: { color: 'error', text: '已锁定' }
    }

    const config = statusConfig[record.status as keyof typeof statusConfig]
    return config ? <Tag color={config.color}>{config.text}</Tag> : <Tag>{record.status}</Tag>
  }

  const getGroupTypeTag = () => {
    if (record.type !== 'group' || !record.groupType) return null
    
    const typeConfig = {
      system: { color: 'gold', text: '系统组' },
      custom: { color: 'blue', text: '自定义' }
    }

    const config = typeConfig[record.groupType as keyof typeof typeConfig]
    return config ? <Tag color={config.color}>{config.text}</Tag> : <Tag>{record.groupType}</Tag>
  }

  const hasChildren = record.children && record.children.length > 0

  const getWarningMessage = () => {
    if (record.type === 'group' && hasChildren) {
      return {
        type: 'warning' as const,
        message: '注意',
        description: `该用户组下还有 ${record.children?.length || 0} 个用户，请先移除用户或将用户转移到其他用户组后再删除。`
      }
    }

    return null
  }

  const getResourceDetails = () => {
    const items = [
      {
        key: 'name',
        label: '名称',
        children: record.name
      },
      {
        key: 'type',
        label: '类型',
        children: (
          <Space>
            {getTypeIcon()}
            {getTypeText()}
          </Space>
        )
      }
    ]

    if (record.status) {
      items.push({
        key: 'status',
        label: '状态',
        children: getStatusTag()
      })
    }

    if (record.description) {
      items.push({
        key: 'description',
        label: '描述',
        children: record.description
      })
    }

    // 用户特有信息
    if (record.type === 'user') {
      if (record.username) {
        items.push({
          key: 'username',
          label: '用户名',
          children: record.username
        })
      }
      if (record.email) {
        items.push({
          key: 'email',
          label: '邮箱',
          children: record.email
        })
      }
      if (record.phone) {
        items.push({
          key: 'phone',
          label: '手机号',
          children: record.phone
        })
      }
      if (record.lastLoginTime) {
        items.push({
          key: 'lastLogin',
          label: '最后登录',
          children: new Date(record.lastLoginTime).toLocaleString()
        })
      }
    }

    // 用户组特有信息
    if (record.type === 'group') {
      if (record.groupType) {
        items.push({
          key: 'groupType',
          label: '用户组类型',
          children: getGroupTypeTag()
        })
      }
      if (record.memberCount !== undefined) {
        items.push({
          key: 'memberCount',
          label: '成员数量',
          children: `${record.memberCount} 个用户`
        })
      }
      if (record.permissions) {
        items.push({
          key: 'permissions',
          label: '权限数量',
          children: `${record.permissions.length} 个权限`
        })
      }
    }

    return items
  }

  const warningInfo = getWarningMessage()

  return (
    <Modal
      title={
        <Space>
          <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
          确认删除{getTypeText()}
        </Space>
      }
      open={open}
      onOk={handleConfirm}
      onCancel={onCancel}
      confirmLoading={loading}
      okText="确认删除"
      cancelText="取消"
      okButtonProps={{ danger: true }}
      width={600}
    >
      <div style={{ padding: '16px 0' }}>
        {/* 警告信息 */}
        {warningInfo && (
          <Alert
            message={warningInfo.message}
            description={warningInfo.description}
            type={warningInfo.type}
            showIcon
            style={{ marginBottom: 24 }}
          />
        )}

        {/* 确认提示 */}
        <div style={{ marginBottom: 24 }}>
          <Text>
            您确定要删除这个{getTypeText()}吗？此操作无法撤销。
          </Text>
        </div>

        {/* 资源详细信息 */}
        <Descriptions
          title="资源信息"
          bordered
          size="small"
          column={1}
          items={getResourceDetails()}
        />

        {/* 子资源信息 */}
        {hasChildren && (
          <div style={{ marginTop: 16 }}>
            <Alert
              message="关联资源"
              description={
                <div>
                  <div style={{ marginBottom: 8 }}>
                    该{getTypeText()}下包含以下资源：
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {record.children?.map((child, index) => (
                      <Tag key={index} color="blue">
                        {child.type === 'user' && <UserOutlined />}
                        {' '}{child.name}
                      </Tag>
                    ))}
                  </div>
                </div>
              }
              type="info"
              showIcon
              icon={<InfoCircleOutlined />}
            />
          </div>
        )}

        {/* 最终确认 */}
        <div style={{ 
          marginTop: 24, 
          padding: '12px', 
          backgroundColor: '#fff2f0', 
          border: '1px solid #ffccc7',
          borderRadius: '6px'
        }}>
          <Space>
            <WarningOutlined style={{ color: '#ff4d4f' }} />
            <Text strong style={{ color: '#ff4d4f' }}>
              请再次确认：删除操作不可恢复
            </Text>
          </Space>
        </div>
      </div>
    </Modal>
  )
}