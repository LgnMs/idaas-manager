import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-bold mb-4">阿里云IDaaS管理平台</h1>
          <p className="text-lg text-gray-600 mb-8">
            统一身份认证服务管理系统 - 管理IDaaS实例、应用、用户和权限配置
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
          <Link
            href="/idaas"
            className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          >
            <h2 className="mb-3 text-2xl font-semibold">
              IDaaS管理中心{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                →
              </span>
            </h2>
            <p className="m-0 max-w-[30ch] text-sm opacity-50">
              管理阿里云IDaaS实例、应用集成、用户权限和身份认证配置。
            </p>
          </Link>

          <Link
            href="/manager"
            className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          >
            <h2 className="mb-3 text-2xl font-semibold">
              传统用户管理{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                →
              </span>
            </h2>
            <p className="m-0 max-w-[30ch] text-sm opacity-50">
              传统的用户权限管理系统，支持基础的CRUD操作。
            </p>
          </Link>

          <Link
            href="/test-crud"
            className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          >
            <h2 className="mb-3 text-2xl font-semibold">
              功能测试{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                →
              </span>
            </h2>
            <p className="m-0 max-w-[30ch] text-sm opacity-50">
              测试所有CRUD功能是否正常工作，验证系统稳定性。
            </p>
          </Link>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row mt-8">
          <Link
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="/idaas"
          >
            开始管理IDaaS
          </Link>
          <Link
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="/manager"
          >
            传统管理
          </Link>
        </div>

        {/* 特性介绍 */}
        <div className="mt-12 w-full max-w-4xl">
          <h3 className="text-2xl font-semibold mb-6 text-center">核心功能特性</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="text-lg font-semibold mb-3 text-blue-600">🏢 IDaaS实例管理</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <li>• 多地域IDaaS实例创建和管理</li>
                <li>• 实例状态监控和健康度检查</li>
                <li>• 版本升级和配置管理</li>
                <li>• 资源使用情况统计</li>
              </ul>
            </div>
            <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="text-lg font-semibold mb-3 text-green-600">📱 应用集成管理</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <li>• Web、移动、API应用接入</li>
                <li>• 单点登录(SSO)配置</li>
                <li>• 多种认证方式支持</li>
                <li>• 应用状态和访问控制</li>
              </ul>
            </div>
            <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="text-lg font-semibold mb-3 text-purple-600">👥 用户权限管理</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <li>• 用户生命周期管理</li>
                <li>• 用户组和权限配置</li>
                <li>• 批量用户操作</li>
                <li>• 用户活跃度统计</li>
              </ul>
            </div>
            <div className="p-6 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              <h4 className="text-lg font-semibold mb-3 text-orange-600">📊 监控与审计</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <li>• 登录统计和行为分析</li>
                <li>• 服务健康度监控</li>
                <li>• 操作审计日志</li>
                <li>• 实时状态展示</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <p className="text-sm text-gray-500">
          阿里云IDaaS管理平台 - 企业级身份认证解决方案
        </p>
      </footer>
    </div>
  );
}