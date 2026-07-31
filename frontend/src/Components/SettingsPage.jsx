function SettingsPage({ settings, onChange }) {
    function updateField(event) {
        const { name, value, checked, type } = event.target;
        onChange({ ...settings, [name]: type === "checkbox" ? checked : value });
    }

    return (
        <section className="settings-card">
            <p className="section-label">PREFERENCES</p>
            <h2>Workspace settings</h2>
            <p className="settings-description">These settings apply to your current session.</p>

            <div className="settings-form">
                <div className="form-group">
                    <label htmlFor="userName">Display name</label>
                    <input id="userName" name="userName" value={settings.userName} onChange={updateField} />
                </div>

                <label className="toggle-row">
                    <div>
                        <strong>Browser notifications</strong>
                        <span>Show reminders for upcoming items.</span>
                    </div>
                    <input type="checkbox" name="notifications" checked={settings.notifications} onChange={updateField} />
                </label>

                <label className="toggle-row">
                    <div>
                        <strong>Compact item rows</strong>
                        <span>Use less vertical space in lists.</span>
                    </div>
                    <input type="checkbox" name="compactRows" checked={settings.compactRows} onChange={updateField} />
                </label>
            </div>
        </section>
    );
}

export default SettingsPage;
