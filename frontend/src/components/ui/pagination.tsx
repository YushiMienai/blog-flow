import { Button } from './button'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className='pagination'>
      <div className='paginationMobile'>
        <Button
          variant='ghost'
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <Button
          variant='ghost'
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>

      <div className='paginationDesktop'>
        <div className='paginationInfo'>
          <p className='paginationText'>
            Page <span className='paginationCurrent'>{currentPage}</span> of{' '}
            <span className='paginationTotal'>{totalPages}</span>
          </p>
        </div>
        <div>
          <nav className='paginationNav'>
            <Button
              variant='ghost'
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className='paginationFirst'
            >
              Previous
            </Button>

            {pages.map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? 'primary' : 'ghost'}
                onClick={() => onPageChange(page)}
                className='paginationPage'
              >
                {page}
              </Button>
            ))}

            <Button
              variant='ghost'
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className='paginationLast'
            >
              Next
            </Button>
          </nav>
        </div>
      </div>
    </div>
  )
}
