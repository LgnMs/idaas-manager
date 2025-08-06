"use client"

import React, { useState } from 'react'
import { 
  Table, 
  Button, 
  Tag, 
  Space, 
  Input, 
  Select, 
  Tooltip,
  Typography
} from 'antd'
import { 
  EditOutlined, 
  DeleteOutlined, 
  UserOutlined, 
  TeamOutlined,
  SearchOutlined,
  SafetyOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  StopOutlined,
  CrownOutlined,
  SettingOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { IDaaSTreeNode } from '@/types/idaas'

const { Search } = Input
const { Option } = Select
const { Text } = Typography

interface IDaaSTreeTableProps {
  data: IDaaSTreeNode[]
  loading: boolean
  onEdit: (record: IDaaSTreeNode) => void
  onDelete: (record: IDaaSTreeNode) => void
}

export function IDaaSTreeTable({ data, loading, onEdit, onDelete }: IDaaSTreeTableProps) {
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  // 获取类型图标
  const getTypeIcon = (record: IDaaSTreeNode) => {
    if (record.type === 'group') {
      return record.groupType === 'system' 
        ? <CrownOutlined style={{ color: '#fa8c16' }} />
        : <TeamOutlined style={{ color: '#1677ff' }} />
    }
    return <UserOutlined style={{ color: '#13c2c2' }} />
  }

  // 获取状态图标和颜色
  const getStatusTag = (record: IDaaSTreeNode) => {
    if (!record.status) return null

    const statusConfig = {
      active: { color: 'success', icon: <PlayCircleOutlined />, text: '活跃' },
      inactive: { color: 'default', icon: <PauseCircleOutlined />, text: '非活跃' },
      locked: { color: 'error', icon: <StopOutlined />, text: '已锁定' }
    }

    const config = statusConfig[record.status as keyof typeof statusConfig]
    if (!config) return <Tag>{record.status}</Tag>

    return (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    )
  }

  // 获取用户组类型标签
  const getGroupTypeTag = (groupType?: string) => {
    if (!groupType) return null
    
    const typeConfig = {
      system: { color: 'gold', text: '系统组', icon: <CrownOutlined /> },
      custom: { color: 'blue', text: '自定义', icon: <SettingOutlined /> }
    }

    const config = typeConfig[groupType as keyof typeof typeConfig]
    return config ? (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    ) : <Tag>{groupType}</Tag>
  }

  // 过滤数据
  const filteredData = data.map(group => {
    const filteredChildren = group.children?.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchText.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchText.toLowerCase()) ||
        user.username?.toLowerCase().includes(searchText.toLowerCase()) ||
        user.department?.toLowerCase().includes(searchText.toLowerCase()) ||
        user.position?.toLowerCase().includes(searchText.toLowerCase())
      
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter
      const matchesType = typeFilter === 'all' || user.type === typeFilter

      return matchesSearch && matchesStatus && matchesType
    })

    const groupMatches = 
      group.name.toLowerCase().includes(searchText.toLowerCase()) ||
      group.description?.toLowerCase().includes(searchText.toLowerCase())

    const shouldShowGroup = 
      (typeFilter === 'all' || typeFilter === 'group') &&
      (groupMatches || (filteredChildren && filteredChildren.length > 0))

    if (!shouldShowGroup) return null

    return {
      ...group,
      children: filteredChildren
    }
  }).filter(Boolean) as IDaaSTreeNode[]

  const columns: ColumnsType<IDaaSTreeNode> = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      render: (text: string, record: IDaaSTreeNode) => (
        <Space>
          {getTypeIcon(record)}
          <div>
            <Text strong={record.type === 'group'}>{text}</Text>
            {record.type === 'user' && record.username && (
              <div style={{ fontSize: '12px', color: '#666' }}>
                @{record.username}
              </div>
            )}
          </div>
        </Space>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type: string, record: IDaaSTreeNode) => {
        const typeMap = {
          group: '用户组',
          user: '用户'
        }
        const typeText = typeMap[type as keyof typeof typeMap] || type
        
        return (
          <Space direction="vertical" size={0}>
            <Tag color={type === 'group' ? 'blue' : 'green'}>{typeText}</Tag>
            {record.type === 'group' && getGroupTypeTag(record.groupType)}
          </Space>
        )
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (_, record: IDaaSTreeNode) => getStatusTag(record),
    },
    {
      title: '详细信息',
      key: 'details',
      width: 200,
      render: (_, record: IDaaSTreeNode) => {
        if (record.type === 'user') {
          return (
            <div style={{ fontSize: '12px' }}>
              <div>邮箱: {record.email || '-'}</div>
              <div>电话: {record.phone || '-'}</div>
              {record.department && <div>部门: {record.department}</div>}
              {record.position && <div>职位: {record.position}</div>}
            </div>
          )
        }
        
        if (record.type === 'group') {
          return (
            <div style={{ fontSize: '12px' }}>
              <div>成员数: {record.memberCount || 0} 个用户</div>
              <div>权限数: {record.permissions?.length || 0} 个权限</div>
              {record.description && (
                <div style={{ marginTop: 4, color: '#666' }}>
                  {record.description}
                </div>
              )}
            </div>
          )
        }
        
        return record.description || '-'
      },
    },
    {
      title: '权限信息',
      key: 'permissions',
      width: 150,
      render: (_, record: IDaaSTreeNode) => {
        if (record.type === 'group' && record.permissions) {
          const permissionCount = record.permissions.length
          return (
            <Tooltip title={`包含 ${permissionCount} 个权限`}>
              <Tag icon={<SafetyOutlined />} color="orange">
                {permissionCount} 个权限
              </Tag>
            </Tooltip>
          )
        }
        
        if (record.type === 'user') {
          return (
            <Text type="secondary">继承用户组权限</Text>
          )
        }
        
        return '-'
      },
    },
    {
      title: '最后登录',
      key: 'lastLogin',
      width: 150,
      render: (_, record: IDaaSTreeNode) => {
        if (record.type === 'user' && record.lastLoginTime) {
          const loginTime = new Date(record.lastLoginTime)
          const now = new Date()
          const diffHours = Math.floor((now.getTime() - loginTime.getTime()) / (1000 * 60 * 60))
          
          let timeText = ''
          if (diffHours < 1) {
            timeText = '刚刚'
          } else if (diffHours < 24) {
            timeText = `${diffHours}小时前`
          } else {
            const diffDays = Math.floor(diffHours / 24)
            timeText = `${diffDays}天前`
          }
          
          return (
            <Tooltip title={loginTime.toLocaleString()}>
              <Text type="secondary">{timeText}</Text>
            </Tooltip>
          )
        }
        return '-'
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right',
      render: (_, record: IDaaSTreeNode) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(record)}
            disabled={record.type === 'group' && record.groupType === 'system'}
          >
            删除
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      {/* 搜索和筛选 */}
      <div style={{ marginBottom: 16 }}>
        <Space wrap>
          <Search
            placeholder="搜索名称、邮箱、部门等"
            allowClear
            style={{ width: 300 }}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            prefix={<SearchOutlined />}
          />
          <Select
            placeholder="筛选类型"
            style={{ width: 120 }}
            value={typeFilter}
            onChange={setTypeFilter}
          >
            <Option value="all">全部类型</Option>
            <Option value="group">用户组</Option>
            <Option value="user">用户</Option>
          </Select>
          <Select
            placeholder="筛选状态"
            style={{ width: 120 }}
            value={statusFilter}
            onChange={setStatusFilter}
          >
            <Option value="all">全部状态</Option>
            <Option value="active">活跃</Option>
            <Option value="inactive">非活跃</Option>
            <Option value="locked">已锁定</Option>
          </Select>
        </Space>
      </div>

      {/* 树状表格 */}
      <Table
        columns={columns}
        dataSource={filteredData}
        loading={loading}
        pagination={false}
        scroll={{ x: 1200 }}
        defaultExpandAllRows
        size="middle"
        bordered
        rowKey="key"
        expandable={{
          childrenColumnName: 'children',
          indentSize: 20,
        }}
        locale={{
          emptyText: loading ? '加载中...' : '暂无用户数据'
        }}
      />

      {/* 统计信息 */}
      {!loading && filteredData.length > 0 && (
        <div style={{ marginTop: 16, color: '#666', fontSize: '14px' }}>
          显示 {filteredData.length} 个用户组，共 {
            filteredData.reduce((total, group) => total + (group.children?.length || 0), 0)
          } 个用户
        </div>
      )}
    </div>
  )
}