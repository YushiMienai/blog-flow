import { useNavigate } from 'react-router-dom'
import { Button } from '@components'

export const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div className='notFoundContainer'>
      <div className='notFoundContent'>
        <h1 className='notFoundCode'>404</h1>
        <h2 className='notFoundTitle'>Page not found</h2>
        <p className='notFoundMessage'>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className='notFoundActions'>
          <Button onClick={() => navigate(-1)} variant='secondary'>
            Go Back
          </Button>
          <Button onClick={() => navigate('/')}>
            Home
          </Button>
        </div>
      </div>
    </div>
  )
}
