"use client"

import { useState, useEffect, useCallback } from "react"
import { IDaaSTreeNode, IDaaSStatistics } from "@/types/idaas"
import { IDaaSDataService } from "@/lib/idaas-data"

export function useIDaaSData() {
  const [data, setData] = useState<IDaaSTreeNode[]>([])
  const [statistics, setStatistics] = useState<IDaaSStatistics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [treeData, stats] = await Promise.all([
        IDaaSDataService.getTreeData(),
        IDaaSDataService.getStatistics()
      ])
      setData(treeData)
      setStatistics(stats)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch IDaaS data")
    } finally {
      setLoading(false)
    }
  }, [])

  const refetch = useCallback(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return {
    data,
    statistics,
    loading,
    error,
    refetch
  }
}