import {useEffect, useState} from 'react'
import tasksAPI from '@/shared/api/tasks/index.js'
import RouterLink from '@/shared/ui/RouterLink'

const TaskPage = (props) => {
  const {params} = props;
  const taskId = params.id;

  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    tasksAPI.getById(taskId)
      .then((taskData) => {
        setTask(taskData)
        setHasError(false)
      })
      .catch(() => {
        setHasError(true);
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (hasError) {
    return <div>Task not found</div>;
  }

  return (
    <div className="task-page">
      <h1>{task.title}</h1>
      <p style={{marginBottom: '20px'}}>{task.isDone ? 'Задача выполнена' : 'Задача не выполнена'}</p>
      <RouterLink to={`/`} style={{textDecoration: 'none'}}>
        Вернуться назад
      </RouterLink>
    </div>
  )
}

export default TaskPage