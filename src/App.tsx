import { useCallback, useEffect, useState, type ReactNode } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Modal,
  RadioGroup,
  Select,
  Spinner,
  Stack,
  Table,
  Tabs,
  Textarea,
  ToastProvider,
  Tooltip,
  useToast,
} from './index';

type Member = { name: string; role: string; status: string };

const members: Member[] = [
  { name: 'Ava Chen', role: 'Admin', status: 'Active' },
  { name: 'Leo Park', role: 'Editor', status: 'Away' },
  { name: 'Mira Okonkwo', role: 'Viewer', status: 'Active' },
];

const roleOptions = [
  { label: 'Designer', value: 'designer' },
  { label: 'Engineer', value: 'engineer' },
  { label: 'Product manager', value: 'pm' },
];

const planOptions = [
  { label: 'Free', value: 'free' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise' },
];

const stats = [
  { value: '17', label: 'Components' },
  { value: 'Vitest', label: 'Tests' },
  { value: 'Storybook', label: 'Documentation' },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Showcase() {
  const { showToast } = useToast();

  const [dark, setDark] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [plan, setPlan] = useState('free');

  // theme.css swaps every token when <html> has the "dark" class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  // stable reference so Modal's focus effect doesn't re-run on every render
  const closeModal = useCallback(() => setModalOpen(false), []);

  const emailError =
    submitted && !email.includes('@') ? 'Enter a valid email address' : undefined;

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-12">
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">vio-ui</h1>
            <p className="mt-1 text-sm opacity-80">Design system & component library</p>
          </div>

          <Stack direction="row" gap={3} align="center">
            <Badge variant="plum">v0.0.0</Badge>
            <Badge variant="mint">17 components</Badge>
            <Tooltip label="Switch between light and dark theme">
              <Button variant="secondary" onClick={() => setDark((d) => !d)}>
                {dark ? 'Light mode' : 'Dark mode'}
              </Button>
            </Tooltip>
            <Avatar name="Vio User" />
          </Stack>
        </header>

        {/* Hero */}
        <Card className="space-y-4">
          <h2 className="text-2xl font-bold md:text-3xl">Reusable component library</h2>
          <p className="leading-relaxed opacity-90">
            Theming from CSS variables, dark mode, keyboard-accessible components,
            and documentation in Storybook.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" onClick={() => setModalOpen(true)}>
              Open modal
            </Button>
            <Button variant="outline" onClick={() => showToast('Hello from the hero')}>
              Show toast
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <Card key={s.label}>
              <div className="text-3xl font-extrabold text-wine dark:text-mint">{s.value}</div>
              <div className="text-sm opacity-70">{s.label}</div>
            </Card>
          ))}
        </section>

        <Section title="Buttons">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="plum">Plum</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Forms">
          <Card>
            <form
              noValidate
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                if (!email.includes('@')) return;
                setSaving(true);
                setTimeout(() => {
                  setSaving(false);
                  showToast('Profile saved');
                }, 1200);
              }}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="Full name" placeholder="Ada Lovelace" autoComplete="name" />
                <Input
                  label="Email"
                  type="email"
                  placeholder="ada@vio-ui.dev"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={emailError}
                />
              </div>

              <Textarea label="Bio" rows={3} placeholder="Tell us about yourself" />

              <Select label="Role" options={roleOptions} defaultValue="engineer" />

              <Checkbox label="Subscribe to product updates" defaultChecked />

              <RadioGroup
                label="Billing plan"
                options={planOptions}
                value={plan}
                onChange={setPlan}
              />

              <div className="flex gap-3">
                <Button type="submit" variant="primary" isLoading={saving}>
                  Save profile
                </Button>
                <Button
                  type="reset"
                  variant="outline"
                  onClick={() => {
                    setEmail('');
                    setSubmitted(false);
                  }}
                >
                  Reset
                </Button>
              </div>
            </form>
          </Card>
        </Section>

        <Section title="Data">
          <Card className="overflow-x-auto">
            <Table<Member>
              columns={[
                { key: 'name', header: 'Name' },
                { key: 'role', header: 'Role' },
                { key: 'status', header: 'Status' },
              ]}
              rows={members}
            />
          </Card>
        </Section>

        <Section title="Navigation">
          <Card>
            <Tabs
              tabs={[
                { label: 'Profile', content: <p>Profile information for the current user.</p> },
                { label: 'Settings', content: <p>Account preferences. Changes save automatically.</p> },
                { label: 'Team', content: <p>Manage team members, roles, and permissions.</p> },
              ]}
            />
          </Card>
        </Section>

        <Section title="Overlays and feedback">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="space-y-3">
              <h3 className="font-bold">Modal</h3>
              <p className="text-sm opacity-80">Focus stays inside. Escape closes it.</p>
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                Open modal
              </Button>
            </Card>

            <Card className="space-y-3">
              <h3 className="font-bold">Tooltip</h3>
              <p className="text-sm opacity-80">Shows on hover and keyboard focus.</p>
              <Tooltip label="I show on hover and focus">
                <Button variant="ghost">Hover or tab here</Button>
              </Tooltip>
            </Card>

            <Card className="space-y-3">
              <h3 className="font-bold">Toast</h3>
              <p className="text-sm opacity-80">Short status message that auto-dismisses.</p>
              <Button variant="secondary" onClick={() => showToast('Saved successfully')}>
                Show toast
              </Button>
            </Card>
          </div>

          <Card className="flex items-center gap-4">
            <Spinner size="lg" />
            <div>
              <h3 className="font-bold">Spinner</h3>
              <p className="text-sm opacity-80">Loading indicator with an accessible label.</p>
            </div>
          </Card>
        </Section>

        <footer className="border-t border-plum/20 pt-6 text-xs opacity-60">
          vio-ui | React + Tailwind v4 | Storybook | Vitest
        </footer>
      </main>

      <Modal open={modalOpen} onClose={closeModal} title="Confirm action">
        <p className="mb-4 text-sm">
          Press Escape or Cancel to close. Keyboard focus stays inside this dialog.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              closeModal();
              showToast('Action confirmed');
            }}
          >
            Confirm
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Showcase />
    </ToastProvider>
  );
}