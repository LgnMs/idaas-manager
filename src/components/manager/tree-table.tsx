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
  Avatar,
  Typography 
} from 'antd'
import { 
  EditOutlined, 
  DeleteOutlined, 
  UserOutlined, 
  TeamOutlined,
  SearchOutlined,
  SafetyOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { TreeNode } from '@/types/manager'

const { Search } = Input
const { Option } = Select
const { Text } = Typography

interface TreeTableProps {
  data: TreeNode[]
  loading: boolean
  onEdit: (record: TreeNode) => void
  onDelete: (record: TreeNode) => void
}

export function TreeTable({ data, loading, onEdit, onDelete }: TreeTableProps) {
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  // 过滤数据
  const filteredData = data.map(group => {
    const filteredChildren = group.children?.filter(user => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchText.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchText.toLowerCase()) ||
        user.role?.toLowerCase().includes(searchText.toLowerCase())
      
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
  }).filter(Boolean) as TreeNode[]

  const columns: ColumnsType<TreeNode> = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text: string, record: TreeNode) => (
        <Space>
          {record.type === 'group' ? (
            <Avatar size="small" icon={<TeamOutlined />} style={{ backgroundColor: '#1677ff' }} />
          ) : (
            <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: '#52c41a' }} />
          )}
          <Text strong={record.type === 'group'}>{text}</Text>
        </Space>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 80,
      render: (type: string) => (
        <Tag color={type === 'group' ? 'blue' : 'green'}>
          {type === 'group' ? '用户组' : '用户'}
        </Tag>
      ),
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 200,
      render: (email: string) => email || '-',
    },
    {
      title: '角色/描述',
      key: 'roleOrDesc',
      width: 150,
      render: (_, record: TreeNode) => (
        <Text>{record.role || record.description || '-'}</Text>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: string) => {
        if (!status) return '-'
        return (
          <Tag color={status === 'active' ? 'success' : 'error'}>
            {status === 'active' ? '激活' : '禁用'}
          </Tag>
        )
      },
    },
    {
      title: '权限',
      key: 'permissions',
      width: 120,
      render: (_, record: TreeNode) => {
        if (record.type === 'user') return '-'
        const permissionCount = record.permissions?.length || 0
        return (
          <Tooltip 
            title={record.permissions?.map(p => p.name).join(', ') || '无权限'}
          >
            <Tag icon={<SafetyOutlined />} color="orange">
              {permissionCount} 个权限
            </Tag>
          </Tooltip>
        )
      },
    },
    {
      title: '薪资',
      dataIndex: 'salary',
      key: 'salary',
      width: 100,
      render: (salary: number) => {
        if (!salary) return '-'
        return `¥${salary.toLocaleString()}`
      },
    },
    {
      title: '加入时间',
      dataIndex: 'joinDate',
      key: 'joinDate',
      width: 120,
      render: (date: string) => date || '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right',
      render: (_, record: TreeNode) => (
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
            placeholder="搜索名称、邮箱或角色"
            allowClear
            style={{ width: 250 }}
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
            <Option value="active">激活</Option>
            <Option value="inactive">禁用</Option>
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
          emptyText: loading ? '加载中...' : '暂无数据'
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