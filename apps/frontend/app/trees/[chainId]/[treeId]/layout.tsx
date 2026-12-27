import { ReactNode } from 'react';

const TreesLayout = ({ children }: { children: ReactNode }) => (
  <div className='max-h-[calc(100vh-var(--banner-height,0px))] w-screen overflow-hidden'>{children}</div>
);

export default TreesLayout;
