"use client"

import React from 'react'
import { Layout, Menu, Typography, Space, Avatar, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { 
  UserOutlined, 
  HomeOutlined, 
  TeamOutlined,
  SettingOutlined,
  LogoutOutlined
} from '@ant-design/icons'
import Link from 'next/link'

const { Header, Content } = Layout
const { Text } = Typography

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // 用户下拉菜单
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人资料',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ]

  // 主导航菜单
  const navItems: MenuProps['items'] = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: <Link href="/">首页</Link>,
    },
    {
      key: 'manager',
      icon: <TeamOutlined />,
      label: <Link href="/manager">用户管理</Link>,
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          padding: '0 24px'
        }}
      >
        {/* 左侧：Logo和导航 */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ marginRight: 32 }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Space>
                <TeamOutlined style={{ fontSize: '24px', color: '#1677ff' }} />
                <Text strong style={{ fontSize: '18px', color: '#1677ff' }}>
                  管理系统
                </Text>
              </Space>
            </Link>
          </div>
          
          <Menu
            mode="horizontal"
            selectedKeys={['manager']}
            items={navItems}
            style={{ 
              border: 'none',
              background: 'transparent',
              minWidth: 200
            }}
          />
        </div>

        {/* 右侧：用户信息 */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Dropdown 
            menu={{ items: userMenuItems }} 
            placement="bottomRight"
            arrow
          >
            <Space style={{ cursor: 'pointer', padding: '8px 12px', borderRadius: '6px' }}>
              <Avatar size="small" icon={<UserOutlined />} />
              <Text>管理员</Text>
            </Space>
          </Dropdown>
        </div>
      </Header>

      <Content style={{ background: '#f5f5f5' }}>
        {children}
      </Content>
    </Layout>
  )
}