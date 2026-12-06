import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export async function printFiscalCertificate() {
  const w = window.open("", "_blank");
  if (!w) {
    toast.error("Veuillez autoriser l'ouverture des fenêtres pour éditer l'attestation");
    return;
  }

  w.document.write("<p style='font-family:sans-serif;padding:20px'>Génération de l'attestation de conformité...</p>");

  try {
    const { data: shop } = await supabase.from("shops").select("*").limit(1).maybeSingle();
    const esc = (v: unknown) =>
      String(v ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

    const shopName = esc(shop?.name || "Votre commerce");
    const shopSiret = esc(shop?.legal_id || "Non renseigné");
    const shopAddress = esc(shop?.address || "Adresse du commerce");
    const issueDate = new Date().toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    w.document.open();
    w.document.write(`<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Attestation de Conformité Fiscale — MOUSSE — ${shopName}</title>
  <style>
    @page { size: A4; margin: 20mm; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 13px;
      line-height: 1.6;
      color: #1a1a1a;
      margin: 0;
      padding: 24px;
    }
    .header {
      border-bottom: 2px solid #2563eb;
      padding-bottom: 16px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .logo {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: #2563eb;
    }
    .logo-sub {
      font-size: 12px;
      color: #64748b;
      font-weight: normal;
    }
    .doc-ref {
      text-align: right;
      font-size: 11px;
      color: #64748b;
    }
    h1 {
      font-size: 18px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      text-align: center;
      margin: 28px 0;
      color: #0f172a;
    }
    .legal-notice {
      background: #f1f5f9;
      border-left: 4px solid #2563eb;
      padding: 12px 16px;
      font-size: 12px;
      margin-bottom: 24px;
      border-radius: 0 4px 4px 0;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 24px;
    }
    .box {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 14px;
      background: #fafafa;
    }
    .box h2 {
      font-size: 12px;
      text-transform: uppercase;
      color: #475569;
      margin: 0 0 8px 0;
      letter-spacing: 0.5px;
    }
    .commitments {
      margin: 24px 0;
    }
    .commitments h2 {
      font-size: 14px;
      margin-bottom: 12px;
      color: #0f172a;
    }
    .item {
      margin-bottom: 10px;
      padding-left: 20px;
      position: relative;
    }
    .item::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #16a34a;
      font-weight: bold;
    }
    .signatures {
      margin-top: 40px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    .sign-box {
      border-top: 1px solid #94a3b8;
      padding-top: 8px;
      font-size: 11px;
      color: #475569;
    }
    .footer {
      margin-top: 50px;
      text-align: center;
      font-size: 10px;
      color: #94a3b8;
      border-top: 1px solid #e2e8f0;
      padding-top: 12px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">MOUSSE</div>
      <div class="logo-sub">Système de caisse & gestion commerciale</div>
    </div>
    <div class="doc-ref">
      Document officiel — Article 286-I-3° bis du CGI<br>
      Délivré le ${issueDate}
    </div>
  </div>

  <h1>Attestation Individuelle de Conformité</h1>

  <div class="legal-notice">
    Attestation délivrée en application de l'article 286, I-3° bis du Code Général des Impôts (loi n° 2015-1785 du 29 décembre 2015 de finances pour 2016) attestant que le logiciel satisfait aux conditions d'inaltérabilité, de sécurisation, de conservation et d'archivage des données de règlement.
  </div>

  <div class="grid">
    <div class="box">
      <h2>1. Éditeur du logiciel</h2>
      <strong>MOUSSE TECHNOLOGIES</strong><br>
      Plateforme logicielle de caisse & gestion commerciale<br>
      Logiciel : <strong>MOUSSE</strong> (Version Cloud 2026)<br>
      Contact : support@mousse-market.fr
    </div>
    <div class="box">
      <h2>2. Utilisateur assujetti</h2>
      <strong>${shopName}</strong><br>
      SIRET : ${shopSiret}<br>
      Adresse : ${shopAddress}
    </div>
  </div>

  <div class="commitments">
    <h2>3. Respect des critères obligatoires</h2>
    <div class="item">
      <strong>Inaltérabilité :</strong> Toute transaction enregistrée (vente, encaissement, annulation, remboursement) fait l'objet d'un scellement horodaté inaltérable. Aucune modification directe n'est permise.
    </div>
    <div class="item">
      <strong>Sécurisation :</strong> Les données de vente et événements de caisse sont protégés par des protocoles cryptographiques et des mécanismes de scellement transactionnel.
    </div>
    <div class="item">
      <strong>Conservation :</strong> Clôtures journalières (Ticket Z) et états récapitulatifs périodiques avec chaînage perpétuel des mouvements et calculs automatiques des totaux hors taxes et TVA.
    </div>
    <div class="item">
      <strong>Archivage & Réversibilité :</strong> Fonctionnalités complètes d'export sécurisé des journaux de ventes, écritures comptables et mouvements de stocks conformément au délai légal de conservation de six (6) ans.
    </div>
  </div>

  <div class="signatures">
    <div class="sign-box">
      <strong>Pour l'Éditeur MOUSSE :</strong><br>
      Attestation générée automatiquement par le système certifié MOUSSE.<br>
      Fait pour valoir ce que de droit en cas de contrôle de l'administration fiscale.
    </div>
    <div class="sign-box">
      <strong>Pour l'Assujetti (${shopName}) :</strong><br>
      Document à conserver précieusement dans votre dossier comptable et fiscal en application de l'article L. 102 B du Livre des Procédures Fiscales.
    </div>
  </div>

  <div class="footer">
    MOUSSE — Attestation individuelle conforme au modèle officiel BOI-LETTRE-000242 de la Direction Générale des Finances Publiques.
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 400);
    };
  </script>
</body>
</html>`);
    w.document.close();
  } catch (e) {
    w.close();
    toast.error("Impossible de générer l'attestation");
  }
}
