import { Link } from 'react-router-dom';
import { UseProducts } from '../hooks/UseProducts';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { 
    Categories, 
    SelectedCategory, 
    SetSelectedCategory,
    SortOrder,
    SetSortOrder 
  } = UseProducts();

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-full w-72 bg-white border-r border-border-gray z-50 transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:z-30 lg:translate-x-0 lg:block
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full p-8 overflow-y-auto">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">
              Menu
            </h2>
            <button onClick={onClose} className="p-2 -mr-2 text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2 mb-10">
            <div className="w-1.5 h-6 bg-brand-blue rounded-full" />
            <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">
              Filters
            </h2>
          </div>

          <div className="space-y-12">
            {/* Price Range / Sorting */}
            <section className="space-y-4">
              <h3 className="text-[10px] font-black text-gray-400 flex items-center gap-2 uppercase tracking-widest">
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                Price Range
              </h3>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'low-to-high', label: 'low to high', value: 'asc' },
                  { id: 'high-to-low', label: 'high to low', value: 'desc' }
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                        SetSortOrder(option.value as 'asc' | 'desc');
                        if (window.innerWidth < 1024) onClose();
                    }}
                    className={`
                      text-left px-4 py-3 rounded-xl text-xs font-bold transition-all border
                      ${SortOrder === option.value 
                        ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                        : 'border-gray-100 text-gray-500 hover:border-brand-blue/30 hover:bg-gray-50'
                      }
                      truncate
                    `}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Categories */}
            <section className="space-y-4">
              <h3 className="text-[10px] font-black text-gray-400 flex items-center gap-2 uppercase tracking-widest">
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                Categories
              </h3>
              <div className="flex flex-col gap-1">
                {Categories.map(cat => (
                  <label
                    key={cat}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer hover:bg-gray-50 transition-all group"
                  >
                    <div className="relative flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={SelectedCategory === cat}
                        onChange={() => {
                            SetSelectedCategory(cat);
                            if (window.innerWidth < 1024) onClose();
                        }}
                        className="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-lg checked:bg-brand-blue checked:border-brand-blue transition-all cursor-pointer shadow-sm"
                      />
                      <svg 
                        className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" 
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={`text-xs font-bold transition-colors lowercase ${SelectedCategory === cat ? 'text-gray-900 border-b-2 border-brand-blue/30 pb-0.5' : 'text-gray-500 group-hover:text-gray-700'}`}>
                      {cat === 'jewelery' ? 'jewellery' : cat}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <footer className="mt-auto pt-10 border-t border-gray-100">
            <Link 
              to="/" 
              className="group flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-blue transition-colors"
            >
              <span>←</span>
              <span>Back to Home</span>
            </Link>
          </footer>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
