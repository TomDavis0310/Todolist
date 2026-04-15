import React from 'react'
import { Card, Tag, Space, Button, Typography, Tooltip, Popconfirm } from 'antd'
import { ClockCircleOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

export type Priority = 'low' | 'medium' | 'high'

export interface TaskCardProps {
  id: string
  title: string
  dueDate?: string | Date | null
  priority: Priority
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  className?: string
}

const PRIORITY_COLOR: Record<Priority, string> = {
  low: 'green',
  medium: 'gold',
  high: 'red',
}

const PRIORITY_LABEL: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

const TaskCard: React.FC<TaskCardProps> = ({ id, title, dueDate, priority, onEdit, onDelete, className }) => {
  const due = dueDate ? new Date(dueDate) : null
  const now = new Date()
  const isOverdue = !!due && due.getTime() < now.getTime()

  const formattedDue = due ? due.toLocaleString() : 'No due date'

  return (
    <Card className={`p-3 ${className ?? ''}`} bodyStyle={{ padding: 12 }}>
      <div className="flex items-start justify-between">
        <div>
          <Typography.Text strong className="block text-lg">
            {title}
          </Typography.Text>

          <div className="flex items-center gap-2 mt-2">
            <ClockCircleOutlined style={{ color: isOverdue ? 'red' : undefined }} />
            <Tooltip title={formattedDue}>
              <Typography.Text style={{ color: isOverdue ? 'red' : undefined }}>
                {formattedDue}
              </Typography.Text>
            </Tooltip>

            <Tag color={PRIORITY_COLOR[priority]} className="ml-2">
              {PRIORITY_LABEL[priority]}
            </Tag>
          </div>
        </div>

        <Space size={8}>
          <Button icon={<EditOutlined />} onClick={() => onEdit(id)}>
            Edit
          </Button>

          <Popconfirm title="Delete this task?" onConfirm={() => onDelete(id)} okText="Yes" cancelText="No">
            <Button danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      </div>
    </Card>
  )
}

export default TaskCard
