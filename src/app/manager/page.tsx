"use client"

import React, { useState } from 'react'
import { 
  Layout, 
  Card, 
  Statistic, 
  Button, 
  Space, 
  Typography, 
  Row, 
  Col,
  Alert,
  Dropdown,
  MenuProps
} from 'antd'
import { 
  PlusOutlined, 
  UserOutlined, 
  TeamOutlined, 
  SafetyOutlined,
  DownOutlined
} from '@ant-design/icons'
import { TreeTable } from '@/components/manager/tree-table'
import { CreateModalAntd } from '@/components/manager/create-modal-antd'
import { EditModalAntd } from '@/components/manager/edit-modal-antd'
import { DeleteModalAntd } from '@/components/manager/delete-modal-antd'
import { useManagerData } from '@/hooks/use-manager-data'
import { TreeNode } from '@/types/manager'

const { Content } = Layout
const { Title, Paragraph } = Typography

export default function ManagerPage() {
  const { data, loading, error, refetch } = useManagerData()
  
  // Modal states
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<TreeNode | null>(null)

  // 计算统计数据
  const stats = React.useMemo(() => {
    const totalGroups = data.length
    const totalUsers = data.reduce((sum, group) => sum + (group.children?.length || 0), 0)
    const activeUsers = data.reduce((sum, group) => 
      sum + (group.children?.filter(user => user.status === 'active').length || 0), 0
    )
    const inactiveUsers = totalUsers - activeUsers
    const totalPermissions = data.reduce((sum, group) => 
      sum + (group.permissions?.length || 0), 0
    )

    return {
      totalGroups,
      totalUsers,
      activeUsers,
      inactiveUsers,
      totalPermissions
    }
  }, [data])

  const handleEdit = (record: TreeNode) => {
    setSelectedRecord(record)
    setEditModalOpen(true)
  }

  const handleDelete = (record: TreeNode) => {
    setSelectedRecord(record)
    setDeleteModalOpen(true)
  }

  const handleModalSuccess = () => {
    refetch()
    setCreateModalOpen(false)
    setEditModalOpen(false)
    setDeleteModalOpen(false)
    setSelectedRecord(null)
  }

  const handleModalCancel = () => {
    setCreateModalOpen(false)
    setEditModalOpen(false)
    setDeleteModalOpen(false)
    setSelectedRecord(null)
  }

  // 创建按钮下拉菜单
  const createMenuItems: MenuProps['items'] = [
    {
      key: 'user',
      icon: <UserOutlined />,
      label: '创建用户',
    },
    {
      key: 'group',
      icon: <TeamOutlined />,
      label: '创建用户组',
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Content style={{ padding: '24px' }}>
        {/* 页面标题 */}
        <div style={{ marginBottom: 24 }}>
          <Title level={2} style={{ margin: 0 }}>
            用户权限管理
          </Title>
          <Paragraph style={{ margin: '8px 0 0 0', color: '#666' }}>
            管理用户组和用户信息，配置权限设置
          </Paragraph>
        </div>

        {/* 错误提示 */}
        {error && (
          <Alert
            message="加载失败"
            description={error}
            type="error"
            showIcon
            closable
            style={{ marginBottom: 24 }}
          />
        )}

        {/* 统计卡片 */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="用户组总数"
                value={stats.totalGroups}
                prefix={<TeamOutlined style={{ color: '#1677ff' }} />}
                valueStyle={{ color: '#1677ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="用户总数"
                value={stats.totalUsers}
                prefix={<UserOutlined style={{ color: '#52c41a' }} />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="激活用户"
                value={stats.activeUsers}
                suffix={`/ ${stats.totalUsers}`}
                prefix={<UserOutlined style={{ color: '#52c41a' }} />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="权限配置"
                value={stats.totalPermissions}
                prefix={<SafetyOutlined style={{ color: '#fa8c16' }} />}
                valueStyle={{ color: '#fa8c16' }}
              />
            </Card>
          </Col>
        </Row>

        {/* 主要内容区域 */}
        <Card
          title={
            <Space>
              <TeamOutlined />
              用户组织架构
            </Space>
          }
          extra={
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setCreateModalOpen(true)}
              >
                新建
              </Button>
            </Space>
          }
          style={{ borderRadius: 8 }}
        >
          <TreeTable
            data={data}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </Card>

        {/* 模态框 */}
        <CreateModalAntd
          open={createModalOpen}
          onCancel={handleModalCancel}
          onSuccess={handleModalSuccess}
        />

        <EditModalAntd
          open={editModalOpen}
          record={selectedRecord}
          onCancel={handleModalCancel}
          onSuccess={handleModalSuccess}
        />

        <DeleteModalAntd
          open={deleteModalOpen}
          record={selectedRecord}
          onCancel={handleModalCancel}
          onSuccess={handleModalSuccess}
        />
      </Content>
    </Layout>
  )
}