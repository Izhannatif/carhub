import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { loginUser } from "./UserManagement/api"

const LoginPage = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const response = await loginUser(username, password)
      console.log(response.data)
      const userData = {
        username: response.data.user.username,
        user_type: response.data.user.user_type,
        user_id: response.data.user.id, // Ensure this is included in the response
        access_token: response.data.access,
      }
      login(userData)
      navigate("/dashboard")
    } catch (err) {
      setError("Invalid credentials. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-start h-screen w-full bg-[#f1f1f1] py-20 gap-10 login-page -ml-16 ">
      <h1 className="parkin font-black text-7xl text-slate-950 tracking-tight drop-shadow-[0px_0px_3px_gray]">A2BCARHUB</h1>
      <div className="bg-[#ffffff04] rounded-3xl backdrop-blur-md shadow-2xl border border-slate-900 flex flex-col py-10 px-8 w-5/6 md:2-1/3 lg:w-1/4 h-fit text-white justify-start gap-10">
        <p className="parkin text-sm text-gray-900">
          <span className="font-semibold">Login</span> to start your session.
        </p>
        <form onSubmit={handleLogin} className="flex flex-col parkin gap-5 text-slate-950">
          <input
            className="rounded-3xl border border-slate-900 outline-none bg-transparent px-5 py-2"
            placeholder="🙍🏻‍♂️  Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="rounded-3xl border border-slate-900 outline-none bg-transparent px-5 py-2"
            placeholder="🔒  Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="px-4 py-2 text-white bg-slate-900 rounded-3xl hover:bg-slate-800 transition-all duration-300 flex items-center justify-center"
          >
            {loading ? <span className="text-gray-400">Please wait....</span> : "Log In"}
          </button>
          {error && <p className="text-xs text-red-600 text-center">{error}</p>}
          <p className="text-xs text-red-900 underline text-center pointer-events-auto cursor-pointer">
            Forgot Password?
          </p>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
