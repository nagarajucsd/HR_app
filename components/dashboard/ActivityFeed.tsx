import React from 'react';
import Card from '../common/Card';
import { timeAgo } from '../../utils/timeAgo';
import { Notification } from '../../types';

interface ActivityFeedProps {
  notifications: Notification[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ notifications }) => {
  const activities = notifications.slice(0, 5);

  return (
    <Card title="Recent Activity" bodyClassName="p-0">
      {activities.length === 0 ? (
        <div className="p-6 text-sm text-muted-foreground">No recent activity.</div>
      ) : (
        <ul className="divide-y divide-border max-h-[400px] overflow-y-auto">
          {activities.map(activity => (
            <li key={activity.id} className="p-4 hover:bg-secondary/50">
              <p className="text-sm font-semibold text-foreground">{activity.title}</p>
              <p className="text-sm text-muted-foreground">{activity.message}</p>
              <p className="text-xs text-muted-foreground/80 mt-1">{timeAgo(activity.timestamp)}</p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};

export default ActivityFeed;