import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Services from '../pages/Services';
import { programmes } from '../data/servicesContent';

beforeEach(() => {
  Object.defineProperty(Element.prototype, 'scrollIntoView', { configurable:true, value:vi.fn() });
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({ matches:query.includes('prefers-reduced-motion'), media:query, onchange:null, addListener:vi.fn(), removeListener:vi.fn(), addEventListener:vi.fn(), removeEventListener:vi.fn(), dispatchEvent:vi.fn() }));
});
afterEach(()=>{cleanup();vi.restoreAllMocks();});
const mount=(entry='/services')=>render(<MemoryRouter initialEntries={[entry]}><Services/></MemoryRouter>);
describe('Services storybook',()=>{
  it('opens the book and navigates forwards and backwards',()=>{
    mount();
    fireEvent.click(screen.getByText('Open the book',{exact:false,selector:'.primary'}));
    expect(screen.getByText('Choose your chapter')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'Next page →'}));
    expect(screen.getByText('Opportunity begins here.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'← Previous'}));
    expect(screen.getByText('Choose your chapter')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'Close book ×'}));
    expect(screen.getByRole('heading',{name:/Every stage[.].*A brighter future[.]/})).toBeInTheDocument();
  });
  it('opens the selected programme from the existing navbar hash',()=>{
    mount('/services#coaching-5-7');
    expect(screen.getByRole('heading',{name:programmes[1].title})).toBeInTheDocument();
    expect(screen.getByLabelText('Jump to chapter')).toHaveValue('coaching-5-7');
  });
  it('preserves both support links',()=>{
    mount('/services#weekly-tests');
    expect(screen.getByRole('heading',{name:'Weekly Test Series'})).toBeInTheDocument();
    expect(screen.getByRole('heading',{name:'Doubt Solving Sessions'})).toBeInTheDocument();
  });
  it('includes every existing student image in reading mode and real registration links',()=>{
    mount();
    fireEvent.click(screen.getByRole('button',{name:'Read as webpage'}));
    const reader=screen.getByRole('region',{name:'Interactive academy prospectus'});
    const images=within(reader).getAllByRole('img');
    for(const p of programmes)for(const a of p.achievements)expect(images.some(img=>img.getAttribute('src')?.endsWith('/services-media/'+a.image))).toBe(true);
    expect(within(reader).getAllByRole('link',{name:'Register now'})[0]).toHaveAttribute('href','/register');
  });
});
