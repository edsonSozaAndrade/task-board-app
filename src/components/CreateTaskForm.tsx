import { useState } from "react"

interface Props {
  onCreate: (data: any) => void
}

export const CreateTaskForm = ({ onCreate }: Props) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    onCreate({
      title,
      description,
      dueDate: new Date().toISOString(),
      taskPriority: 1,
      creatorUserId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      assignedUser: "3fa85f64-5717-4562-b3fc-2c963f66afa6"
    })

    setTitle("")
    setDescription("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button type="submit">Create</button>
    </form>
  )
}
