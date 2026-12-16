import { BackupRestore } from '../../../components/BackupRestore';
import { Profiles } from '../../../components/Profiles';

export const metadata = {
  title: 'Backup and restore',
  description:
    'Move your saved answers, ticked milestones, log and children to another device with a file or a code. No account, and nothing uploaded.',
};

export default function BackupPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Backup and restore</h1>
        <p className="lead">
          This site has no account, so your data does not follow you by itself. This page is how it
          travels: you carry a file or a code.
        </p>
      </section>
      <Profiles />
      <div style={{ marginTop: '1.4rem' }}>
        <BackupRestore />
      </div>
    </div>
  );
}
