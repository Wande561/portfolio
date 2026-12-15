package httpapi

import "testing"

func TestValidateContact(t *testing.T) {
	tests := []struct {
		name       string
		nameField  string
		email      string
		subject    string
		message    string
		wantFields []string
	}{
		{
			name:      "valid input",
			nameField: "Jane Doe",
			email:     "jane@example.com",
			subject:   "Project enquiry",
			message:   "I would like to discuss a new project.",
		},
		{
			name:       "empty fields",
			wantFields: []string{"name", "email", "subject", "message"},
		},
		{
			name:       "invalid email",
			nameField:  "Jane",
			email:      "not-an-email",
			subject:    "Hi",
			message:    "This should fail on the email.",
			wantFields: []string{"email"},
		},
		{
			name:       "display name email is rejected",
			nameField:  "Jane",
			email:      "Jane <jane@example.com>",
			subject:    "Hi",
			message:    "This should fail on the email.",
			wantFields: []string{"email"},
		},
		{
			name:       "short message",
			nameField:  "Jane",
			email:      "jane@example.com",
			subject:    "Hi",
			message:    "too short",
			wantFields: []string{"message"},
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			fields := validateContact(tc.nameField, tc.email, tc.subject, tc.message)
			if len(fields) != len(tc.wantFields) {
				t.Fatalf("got %d field errors (%v), want %d (%v)", len(fields), fields, len(tc.wantFields), tc.wantFields)
			}
			for _, field := range tc.wantFields {
				if _, ok := fields[field]; !ok {
					t.Errorf("expected an error for %q, got %v", field, fields)
				}
			}
		})
	}
}
