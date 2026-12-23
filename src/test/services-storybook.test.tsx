import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Services from '../pages/Services';
import { programmes } from '../data/servicesContent';

beforeEach(() => {
  Object.defineProperty(Element.prototype, 'scrollIntoView', { configurable:true, value:vi.fn() });
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({ matches:query.includes('prefers-reduced-motion'), media:query, onchange:null, addListener:vi.fn(), removeListener:vi.fn(), addEventListener:vi.fn(), removeEventListener:vi.fn(), dispatchEvent:vi.fn() }));
});
afterEach(()=>{cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();vi.useRealTimers();});
const mount=(entry='/services')=>render(<MemoryRouter initialEntries={[entry]}><Services/></MemoryRouter>);
describe('Services storybook',()=>{
  it('opens the book and navigates forwards and backwards',()=>{
    mount();
    fireEvent.click(screen.getByText('Open the book',{exact:false,selector:'.primary'}));
    expect(screen.getByText('Choose your chapter')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'Next page →'}));
    expect(screen.getByText('Fee concessions for girls')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'← Previous'}));
    expect(screen.getByText('Choose your chapter')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'Close book ×'}));
    expect(screen.getByRole('heading',{name:/Coaching for.*Classes 1–10/})).toBeInTheDocument();
  });
  it('opens from the cover and advances when an ordinary desktop page is clicked',()=>{
    const { container }=mount();
    fireEvent.click(container.querySelector('.closed-book')!);
    fireEvent.click(screen.getByRole('heading',{name:'Your guide to Classes 1–10'}));
    expect(screen.getByText('Fee concessions for girls')).toBeInTheDocument();
    expect(screen.getByText(/Spread 2 of /)).toBeInTheDocument();
  });
  it('advances one page at a time on mobile and leaves embedded chapter buttons alone',()=>{
    vi.stubGlobal('innerWidth',360);
    const { container }=mount();
    fireEvent.click(container.querySelector('.closed-book')!);
    expect(screen.getByText(/Page 1 of /)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('heading',{name:'Your guide to Classes 1–10'}));
    expect(screen.getByText(/Page 2 of /)).toBeInTheDocument();
    expect(screen.getByText('Choose your chapter')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:/Rainbow of Success/}));
    expect(screen.getByText(/Page 3 of /)).toBeInTheDocument();
    expect(screen.getByText('Fee concessions for girls')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('heading',{name:'Fee concessions for girls'}));
    expect(screen.getByText(/Page 4 of /)).toBeInTheDocument();
  });
  it.each([360, 1440])('animates and locks a turn until the sheet settles at %ipx', (width)=>{
    vi.stubGlobal('innerWidth',width);
    vi.spyOn(window,'matchMedia').mockImplementation(query=>({
      matches:false,media:query,onchange:null,addListener:vi.fn(),removeListener:vi.fn(),
      addEventListener:vi.fn(),removeEventListener:vi.fn(),dispatchEvent:vi.fn(),
    }));
    vi.useFakeTimers();
    const { container }=mount('/services#programmes');
    const next=screen.getByRole('button',{name:'Next page →'});
    fireEvent.click(next);
    const spread=container.querySelector('.spread')!;
    expect(spread).toHaveAttribute('aria-busy','true');
    expect(next).toBeDisabled();
    expect(container.querySelector('.flip')).toBeInTheDocument();
    expect(container.querySelector('.flip')!.classList.contains('single')).toBe(width<768);
    expect(container.querySelector('.turn-layers')).toHaveAttribute('inert');
    // Ignore accidental second taps during the same animation.
    fireEvent.click(spread);
    act(()=>vi.advanceTimersByTime(600));
    expect(spread).toHaveAttribute('aria-busy','true');
    act(()=>vi.advanceTimersByTime(600));
    expect(container.querySelector('.flip')).not.toBeInTheDocument();
    const label=width<768?'Page':'Spread';
    expect(screen.getByText(new RegExp(label+' 2 of '))).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'← Previous'}));
    expect(container.querySelector('.flip.back')).toBeInTheDocument();
    act(()=>vi.advanceTimersByTime(1200));
    expect(screen.getByText(new RegExp(label+' 1 of '))).toBeInTheDocument();
  });
  it.each([360, 1440])('closes from the last sheet and reopens the first page at %ipx', (width)=>{
    vi.stubGlobal('innerWidth',width);
    const { container }=mount('/services#family-voices');
    if (width<768) fireEvent.click(screen.getByRole('button',{name:'Next page →'}));
    expect(screen.getByRole('heading',{name:'Ask about a batch'})).toBeInTheDocument();
    expect(screen.getByRole('button',{name:'Close notebook'})).toBeInTheDocument();
    // Final-page registration links remain usable and do not close the book.
    expect(screen.getByRole('link',{name:/Register now/})).toHaveAttribute('href','/register');
    fireEvent.click(screen.getByRole('heading',{name:'Ask about a batch'}));
    expect(container.querySelector('.closed-book')).toBeInTheDocument();
    expect(container.querySelector('.cover-heritage')).toHaveTextContent(/Over Two Decades.*of Academic Excellence/);
    fireEvent.click(container.querySelector('.closed-book')!);
    expect(screen.getByRole('heading',{name:'Your guide to Classes 1–10'})).toBeInTheDocument();
    expect(container.querySelector('.notebook-heritage')).toHaveTextContent(/Over Two Decades.*of Academic Excellence/);
    expect(screen.getByText(new RegExp((width<768?'Page':'Spread')+' 1 of '))).toBeInTheDocument();
  });
  it('does not advance when reading in plain webpage mode',()=>{
    mount();
    fireEvent.click(screen.getByRole('button',{name:'Read as webpage'}));
    fireEvent.click(screen.getByRole('heading',{name:'Your guide to Classes 1–10'}));
    expect(screen.getByRole('heading',{name:'Choose your chapter'})).toBeInTheDocument();
    expect(screen.queryByRole('button',{name:'Next page →'})).not.toBeInTheDocument();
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
