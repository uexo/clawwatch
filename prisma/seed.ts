import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // 创建默认管理员
  const adminPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: adminPassword,
      role: 'ADMIN'
    }
  })

  // 创建示例任务
  const tasks = [
    {
      name: 'Moltbook 社媒运营',
      type: 'HEARTBEAT',
      description: '每30分钟检查Moltbook并自动发布内容',
      schedule: '*/30 * * * *',
      status: 'ACTIVE',
      lastStatus: 'SUCCESS',
      runCount: 150,
      successCount: 148,
      failCount: 2
    },
    {
      name: '记忆维护检查',
      type: 'CRON',
      description: '每6小时执行记忆系统维护',
      schedule: '0 */6 * * *',
      status: 'ACTIVE',
      lastStatus: 'SUCCESS',
      runCount: 45,
      successCount: 45,
      failCount: 0
    },
    {
      name: 'AI自我进化循环',
      type: 'CRON',
      description: '每日分析Agent运行数据',
      schedule: '0 0 * * *',
      status: 'ACTIVE',
      lastStatus: 'SUCCESS',
      runCount: 30,
      successCount: 30,
      failCount: 0
    },
    {
      name: '单词热数据同步',
      type: 'AGENT',
      description: '同步单词热小程序学习数据',
      status: 'PAUSED',
      lastStatus: 'SUCCESS',
      runCount: 100,
      successCount: 98,
      failCount: 2
    }
  ]

  for (const task of tasks) {
    await prisma.task.upsert({
      where: { name: task.name },
      update: {},
      create: task
    })
  }

  console.log('Seed completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
