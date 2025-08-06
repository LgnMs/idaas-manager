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
  Progress,
  Badge
} from 'antd'
import { 
  PlusOutlined, 
  UserOutlined, 
  TeamOutlined,
  SafetyOutlined,
  LoginOutlined,
  CalendarOutlined,
  CrownOutlined,
  SettingOutlined
} from '@ant-design/icons'
import { IDaaSTreeTable } from '@/components/idaas/idaas-tree-table'
import { IDaaSCreateModal } from '@/components/idaas/idaas-create-modal'
import { IDaaSEditModal } from '@/components/idaas/idaas-edit-modal'
import { IDaaSDeleteModal } from '@/components/idaas/idaas-delete-modal'
import { useIDaaSData } from '@/hooks/use-idaas-data'
import { IDaaSTreeNode } from '@/types/idaas'

const { Content } = Layout
const { Title, Paragraph, Text } = Typography

export default function IDaaSPage() {
  const { data, statistics, loading, error, refetch } = useIDaaSData()
  
  // Modal states
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<IDaaSTreeNode | null>(null)

  const handleEdit = (record: IDaaSTreeNode) => {
    setSelectedRecord(record)
    setEditModalOpen(true)
  }

  const handleDelete = (record: IDaaSTreeNode) => {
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

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Content style={{ padding: '24px' }}>
        {/* 页面标题 */}
        <div style={{ marginBottom: 24 }}>
          <Title level={2} style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
            <TeamOutlined style={{ marginRight: 12, color: '#1677ff' }} />
            用户权限管理
          </Title>
          <Paragraph style={{ margin: '8px 0 0 0', color: '#666' }}>
            管理用户组、用户和权限配置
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
                title="用户总数"
                value={statistics?.totalUsers || 0}
                prefix={<UserOutlined style={{ color: '#13c2c2' }} />}
                valueStyle={{ color: '#13c2c2' }}
              />
              <div style={{ marginTop: 8, fontSize: '12px' }}>
                <Text type="success">活跃: {statistics?.activeUsers || 0}</Text>
                <Text type="secondary" style={{ marginLeft: 8 }}>
                  非活跃: {statistics?.inactiveUsers || 0}
                </Text>
                <Text type="danger" style={{ marginLeft: 8 }}>
                  锁定: {statistics?.lockedUsers || 0}
                </Text>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="用户组"
                value={statistics?.totalGroups || 0}
                prefix={<TeamOutlined style={{ color: '#1677ff' }} />}
                valueStyle={{ color: '#1677ff' }}
              />
              <div style={{ marginTop: 8, fontSize: '12px' }}>
                <Text style={{ color: '#fa8c16' }}>
                  <CrownOutlined /> 系统组: {statistics?.systemGroups || 0}
                </Text>
                <Text style={{ marginLeft: 8 }}>
                  <SettingOutlined /> 自定义: {statistics?.customGroups || 0}
                </Text>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="权限配置"
                value={statistics?.totalPermissions || 0}
                prefix={<SafetyOutlined style={{ color: '#52c41a' }} />}
                valueStyle={{ color: '#52c41a' }}
              />
              <div style={{ marginTop: 8, fontSize: '12px', color: '#666' }}>
                权限管理和访问控制
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="今日登录"
                value={statistics?.todayLogins || 0}
                prefix={<LoginOutlined style={{ color: '#fa8c16' }} />}
                valueStyle={{ color: '#fa8c16' }}
              />
              <div style={{ marginTop: 8, fontSize: '12px', color: '#666' }}>
                平均: {statistics?.averageDailyLogins || 0} 次/天
              </div>
            </Card>
          </Col>
        </Row>

        {/* 用户活跃度统计 */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} md={12}>
            <Card
              title={
                <Space>
                  <UserOutlined />
                  用户状态分布
                </Space>
              }
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', textAlign: 'center' }}>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                    {statistics?.activeUsers || 0}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>活跃用户</div>
                  <Progress 
                    percent={statistics?.totalUsers ? Math.round((statistics.activeUsers / statistics.totalUsers) * 100) : 0}
                    size="small"
                    strokeColor="#52c41a"
                    showInfo={false}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14' }}>
                    {statistics?.inactiveUsers || 0}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>非活跃</div>
                  <Progress 
                    percent={statistics?.totalUsers ? Math.round((statistics.inactiveUsers / statistics.totalUsers) * 100) : 0}
                    size="small"
                    strokeColor="#faad14"
                    showInfo={false}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff4d4f' }}>
                    {statistics?.lockedUsers || 0}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>已锁定</div>
                  <Progress 
                    percent={statistics?.totalUsers ? Math.round((statistics.lockedUsers / statistics.totalUsers) * 100) : 0}
                    size="small"
                    strokeColor="#ff4d4f"
                    showInfo={false}
                  />
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card
              title={
                <Space>
                  <CalendarOutlined />
                  登录统计
                </Space>
              }
            >
              <Row gutter={16}>
                <Col span={12}>
                  <Statistic
                    title="今日登录"
                    value={statistics?.todayLogins || 0}
                    valueStyle={{ fontSize: '20px' }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="本月登录"
                    value={statistics?.monthlyLogins || 0}
                    valueStyle={{ fontSize: '20px' }}
                  />
                </Col>
              </Row>
              <div style={{ marginTop: 16 }}>
                <Text type="secondary">
                  平均日登录: {statistics?.averageDailyLogins || 0} 次
                </Text>
              </div>
            </Card>
          </Col>
        </Row>

        {/* 主要内容区域 */}
        <Card
          title={
            <Space>
              <TeamOutlined />
              用户组织架构
              <Badge 
                count={data.length} 
                style={{ backgroundColor: '#1677ff' }}
                title="用户组数量"
              />
            </Space>
          }
          extra={
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setCreateModalOpen(true)}
                size="large"
              >
                新建
              </Button>
            </Space>
          }
          style={{ borderRadius: 8 }}
        >
          <IDaaSTreeTable
            data={data}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </Card>

        {/* 模态框 */}
        <IDaaSCreateModal
          open={createModalOpen}
          onCancel={handleModalCancel}
          onSuccess={handleModalSuccess}
        />

        <IDaaSEditModal
          open={editModalOpen}
          record={selectedRecord}
          onCancel={handleModalCancel}
          onSuccess={handleModalSuccess}
        />

        <IDaaSDeleteModal
          open={deleteModalOpen}
          record={selectedRecord}
          onCancel={handleModalCancel}
          onSuccess={handleModalSuccess}
        />
      </Content>
    </Layout>
  )
}