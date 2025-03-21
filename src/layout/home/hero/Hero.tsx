import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

const navigation = [
  { name: 'Home', href: '/', current: false },
  { name: 'All Courses', href: '/courses', current: false },
  { name: 'Instructors', href: '/instructors', current: false },
  { name: 'About', href: '/about', current: false },
  { name: 'Contact', href: '/contact', current: false },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
export default function Hero() {
  return (
    <Disclosure as="nav" className="bg-teal-600 bg-opacity-80 pt-5">
      <div className="my-auto max-w-7xl px-2 md:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-center">
          {/* Logo */}
          <div className="flex shrink-0 items-center">
            <Link href="/">
              <img
                alt="Your Company"
                src="https://res.cloudinary.com/diht3xqze/image/upload/v1740121472/logo-Photoroom_odsita.png"
                width={"200"} className='ms-10'
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 items-center lg:justify-center md:justify-center">
            <div className="md:ml-4 font-medium font-sans text-[15px] text-md/3 md:block">
              <div className="flex lg:space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-800 font-medium font-sans text-[15px] hover:underline hover:underline-offset-8 hover:text-white',
                      'rounded-md px-4 py-2 text-md/3 font-medium font-sans text-[15px]'
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              <a href="/get-started" className=" bg-orange-500 text-gray-900  hover:bg-teal-600 px-3 py-2 rounded-full lg:text-sm transition-colors duration-200">
              START LEARNING</a>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button (Moved to the left) */}
          <div className="absolute inset-y-0 right-0 flex items-center md:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-none focus:ring-inset">
              <Bars3Icon aria-hidden="true" className="block size-6 text-gray-900 group-data-open:hidden" />
              {/* <XMarkIcon aria-hidden="true" className="hidden size-10 group-data-open:block" /> */}
            </DisclosureButton>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <DisclosurePanel className="md:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">  
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current
                  ? 'bg-gray-900 text-gray-500'
                  : 'text-gray-900 hover:underline hover:underline-offset-8 hover:text-white',
                'block rounded-md px-3 py-2 text-md/3 font-medium font-sans text-[15px]'
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
              <div className='sm:py-5'>
              <a href="/get-started" className=" bg-orange-500 mx-2 text-gray-900 hover:bg-teal-600 px-3 py-2 rounded-full transition-colors duration-200">
              START LEARNING</a>
              </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}