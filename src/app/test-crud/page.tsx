"use client"

import React, { useState, useEffect } from 'react'
import { Button, Space, message, Card, Typography } from 'antd'
import { ManagerDataService } from '@/lib/data'
import { CreateUser, CreateUserGroup, UpdateUser, UpdateUserGroup } from '@/types/manager'

const { Title, Text } = Typography

export default function TestCRUDPage() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<string[]>([])

  const addResult = (result: string) => {
    setResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`])
  }

  const testCreateUser = async () => {
    try {
      setLoading(true)
      const userData: CreateUser = {
        name: "测试用户",
        email: "test@example.com",
        role: "测试角色",
        status: "active",
        salary: 8000,
        groupId: "group-1"
      }
      
      const result = await ManagerDataService.createUser(userData)
      addResult(`✅ 创建用户成功: ${result.name} (ID: ${result.id})`)
      message.success('创建用户成功')
    } catch (error) {
      addResult(`❌ 创建用户失败: ${error}`)
      message.error('创建用户失败')
    } finally {
      setLoading(false)
    }
  }

  const testCreateUserGroup = async () => {
    try {
      setLoading(true)
      const groupData: CreateUserGroup = {
        name: "测试用户组",
        description: "这是一个测试用户组",
        permissions: ["1", "2"]
      }
      
      const result = await ManagerDataService.createUserGroup(groupData)
      addResult(`✅ 创建用户组成功: ${result.name} (ID: ${result.id})`)
      message.success('创建用户组成功')
    } catch (error) {
      addResult(`❌ 创建用户组失败: ${error}`)
      message.error('创建用户组失败')
    } finally {
      setLoading(false)
    }
  }

  const testUpdateUser = async () => {
    try {
      setLoading(true)
      const updateData: UpdateUser = {
        id: "user-1",
        name: "张三（已更新）",
        salary: 16000
      }
      
      const result = await ManagerDataService.updateUser(updateData)
      if (result) {
        addResult(`✅ 更新用户成功: ${result.name} - 薪资: ¥${result.salary}`)
        message.success('更新用户成功')
      } else {
        addResult(`❌ 更新用户失败: 用户不存在`)
        message.error('用户不存在')
      }
    } catch (error) {
      addResult(`❌ 更新用户失败: ${error}`)
      message.error('更新用户失败')
    } finally {
      setLoading(false)
    }
  }

  const testUpdateUserGroup = async () => {
    try {
      setLoading(true)
      const updateData: UpdateUserGroup = {
        id: "group-1",
        name: "管理员组（已更新）",
        description: "更新后的管理员组描述"
      }
      
      const result = await ManagerDataService.updateUserGroup(updateData)
      if (result) {
        addResult(`✅ 更新用户组成功: ${result.name}`)
        message.success('更新用户组成功')
      } else {
        addResult(`❌ 更新用户组失败: 用户组不存在`)
        message.error('用户组不存在')
      }
    } catch (error) {
      addResult(`❌ 更新用户组失败: ${error}`)
      message.error('更新用户组失败')
    } finally {
      setLoading(false)
    }
  }

  const testGetData = async () => {
    try {
      setLoading(true)
      const treeData = await ManagerDataService.getTreeData()
      const userGroups = await ManagerDataService.getUserGroups()
      const users = await ManagerDataService.getUsers()
      const permissions = await ManagerDataService.getPermissions()
      
      addResult(`✅ 获取数据成功: ${treeData.length}个用户组, ${users.length}个用户, ${permissions.length}个权限`)
      message.success('获取数据成功')
    } catch (error) {
      addResult(`❌ 获取数据失败: ${error}`)
      message.error('获取数据失败')
    } finally {
      setLoading(false)
    }
  }

  const testDeleteUser = async () => {
    try {
      setLoading(true)
      // 先创建一个测试用户
      const testUser: CreateUser = {
        name: "待删除用户",
        email: "delete@example.com",
        role: "测试",
        status: "active",
        salary: 5000,
        groupId: "group-1"
      }
      
      const createdUser = await ManagerDataService.createUser(testUser)
      addResult(`✅ 创建待删除用户: ${createdUser.name} (ID: ${createdUser.id})`)
      
      // 然后删除这个用户
      const deleted = await ManagerDataService.deleteUser(createdUser.id)
      if (deleted) {
        addResult(`✅ 删除用户成功: ${createdUser.id}`)
        message.success('删除用户成功')
      } else {
        addResult(`❌ 删除用户失败: 用户不存在`)
        message.error('用户不存在')
      }
    } catch (error) {
      addResult(`❌ 删除用户失败: ${error}`)
      message.error('删除用户失败')
    } finally {
      setLoading(false)
    }
  }

  const clearResults = () => {
    setResults([])
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Title level={2}>Manager CRUD 功能测试</Title>
      
      <Card title="测试操作" style={{ marginBottom: '24px' }}>
        <Space wrap>
          <Button type="primary" onClick={testGetData} loading={loading}>
            测试获取数据
          </Button>
          <Button onClick={testCreateUser} loading={loading}>
            测试创建用户
          </Button>
          <Button onClick={testCreateUserGroup} loading={loading}>
            测试创建用户组
          </Button>
          <Button onClick={testUpdateUser} loading={loading}>
            测试更新用户
          </Button>
          <Button onClick={testUpdateUserGroup} loading={loading}>
            测试更新用户组
          </Button>
          <Button onClick={testDeleteUser} loading={loading}>
            测试删除用户
          </Button>
          <Button onClick={clearResults} disabled={loading}>
            清空结果
          </Button>
        </Space>
      </Card>

      <Card title="测试结果" style={{ minHeight: '400px' }}>
        {results.length === 0 ? (
          <Text type="secondary">点击上方按钮开始测试...</Text>
        ) : (
          <div style={{ fontFamily: 'monospace', fontSize: '14px' }}>
            {results.map((result, index) => (
              <div key={index} style={{ marginBottom: '8px', padding: '4px 0' }}>
                {result}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}