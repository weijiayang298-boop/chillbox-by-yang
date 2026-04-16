import React, { useState, useEffect } from 'react'

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [reminderHour, setReminderHour] = useState(18)
  const [reminderMinute, setReminderMinute] = useState(0)

  useEffect(() => {
    checkNotificationSupport()
  }, [])

  const checkNotificationSupport = () => {
    if ('Notification' in window) {
      setNotificationsEnabled(Notification.permission === 'granted')
    }
  }

  const handleToggleNotifications = async (enabled: boolean) => {
    if (enabled) {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission()
        if (permission === 'granted') {
          setNotificationsEnabled(true)
          scheduleNotification()
          alert(`已启用每日 ${reminderHour}:${String(reminderMinute).padStart(2, '0')} 的提醒`)
        }
      }
    } else {
      setNotificationsEnabled(false)
      alert('已关闭提醒')
    }
  }

  const scheduleNotification = () => {
    const now = new Date()
    const target = new Date()
    target.setHours(reminderHour, reminderMinute, 0)

    if (target < now) {
      target.setDate(target.getDate() + 1)
    }

    const delay = target.getTime() - now.getTime()

    // 首次通知
    setTimeout(() => {
      if (Notification.permission === 'granted') {
        new Notification('鲜食记提醒', {
          body: '你有食材可能过期了，快检查一下库存吧！',
          badge: '🥘',
        })
      }

      // 每天重复
      setInterval(() => {
        if (Notification.permission === 'granted') {
          new Notification('鲜食记提醒', {
            body: '你有食材可能过期了，快检查一下库存吧！',
            badge: '🥘',
          })
        }
      }, 24 * 60 * 60 * 1000)
    }, delay)
  }

  const handleHourChange = (delta: number) => {
    const newHour = (reminderHour + delta + 24) % 24
    setReminderHour(newHour)
  }

  const handleMinuteChange = (delta: number) => {
    const newMinute = (reminderMinute + delta + 60) % 60
    setReminderMinute(newMinute)
  }

  return (
    <div className="screen">
      <div className="header">
        <h1 className="header-title">设置</h1>
        <p className="header-subtitle">自定义应用体验</p>
      </div>

      <div className="page-content">
        {/* 通知设置 */}
        <div className="section">
          <h3 className="section-title">🔔 每日提醒</h3>

          <div className="setting-card">
            <div className="setting-row">
              <label>
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={e => handleToggleNotifications(e.target.checked)}
                />
                <span>启用提醒通知</span>
              </label>
            </div>

            {notificationsEnabled && (
              <div className="time-picker">
                <label>提醒时间</label>

                <div className="time-controls">
                  <div className="time-column">
                    <button onClick={() => handleHourChange(1)}>▲</button>
                    <div className="time-value">
                      {String(reminderHour).padStart(2, '0')}
                    </div>
                    <button onClick={() => handleHourChange(-1)}>▼</button>
                  </div>

                  <div className="time-separator">:</div>

                  <div className="time-column">
                    <button onClick={() => handleMinuteChange(15)}>▲</button>
                    <div className="time-value">
                      {String(reminderMinute).padStart(2, '0')}
                    </div>
                    <button onClick={() => handleMinuteChange(-15)}>▼</button>
                  </div>
                </div>

                <small>
                  每天 {String(reminderHour).padStart(2, '0')}:
                  {String(reminderMinute).padStart(2, '0')} 发送提醒
                </small>
              </div>
            )}
          </div>
        </div>

        {/* 关于 */}
        <div className="section">
          <h3 className="section-title">ℹ️ 关于应用</h3>

          <div className="setting-card">
            <div className="about-item">
              <strong>应用名称</strong>
              <p>鲜食记 (FreshKeep)</p>
            </div>

            <div className="about-item">
              <strong>版本</strong>
              <p>0.1.0 Web</p>
            </div>

            <div className="about-item">
              <strong>功能</strong>
              <p>极简食材录入、库存管理、每日提醒、食谱推荐</p>
            </div>
          </div>
        </div>

        {/* 开发者建议 */}
        <div className="section">
          <h3 className="section-title">💡 开发者建议</h3>

          <div className="setting-card">
            <ul className="tips-list">
              <li>尽量将食材名称保持简洁，便于后续搜索和推荐</li>
              <li>定期检查库存，及时移除过期食材</li>
              <li>利用"清库模式"快速消耗即将过期的食材</li>
              <li>根据实际情况调整提醒时间</li>
              <li>所有数据保存在本地浏览器，不会上传到服务器</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
