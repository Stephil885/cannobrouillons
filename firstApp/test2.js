/*
bookingPaiement.aspx

<%@ Page Title="" Language="VB" MasterPageFile="~/Site.master" AutoEventWireup="false"
    CodeFile="bookingPaiement.aspx.vb" Inherits="bookingPaiement" Culture="auto" 
    meta:resourcekey="PageResource1" UICulture="auto" Async="true" 
    EnableEventValidation="false" %>

<%@ Register Assembly="AjaxControlToolkit" Namespace="AjaxControlToolkit" TagPrefix="ajax" %>
<%@ MasterType VirtualPath="~/Site.master" %>
<%@ Import Namespace="LocationCanot.Cookies" %>
<asp:Content ID="Content1" ContentPlaceHolderID="HeadContent" runat="Server">
<link href="App_Themes/Default/bookingPaiement.css" rel="stylesheet" type="text/css" />
<link href="App_Themes/Default/bookingPaiement-responsive.css" rel="stylesheet" type="text/css" />
<link href='https://fonts.googleapis.com/css?family=Open+Sans:400,600,700' rel='stylesheet' type='text/css'>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script type="text/javascript">

        var _gaq = _gaq || [];
        _gaq.push(['_setAccount', 'UA-26186134-2']);
        _gaq.push(['_trackPageview']);

        (function () {
            var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
            ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
            var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
        })();

    </script>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="Body" runat="Server">
    <div class="booking-paiement-page">
        <table align="center" cellspacing="20" class="topTable">
            <tr>
                <td width="1px" valign="top">
                    <table class="titleTable">
                        <tr>
                            <td align="center">
                                <asp:Label runat="server" ID="lblReservation" SkinID="Titre"
                                    Text="RÉSERVATIONS" meta:resourcekey="lblReservationResource"></asp:Label>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div style="background-color: white; padding: 5px" class="roundCornerWithShadow">
                                    <table width="250px" class="reservationTable">
                                        <tr runat="server" id="trDates">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblStartDate" Text='' Font-Bold="True"></asp:Label>
                                            </td>
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblEndDate" Text='' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trMontantActuel" visible="false">
                                            <td align="right">
                                                <asp:Label runat="server" ID="Label1"
                                                    Text='Réservation actuelle (Crédit) : ' Font-Bold="True"
                                                    meta:resourcekey="lblReservationActuelleMontant"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblReservationActuelleMontantValue" Text='0,00 $'
                                                    Font-Bold="True" meta:resourcekey="lblReservationActuelleMontantValue"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trPricePerNight">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblPricePerNight" Text='Prix par nuit : '
                                                    Font-Bold="True"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblPricePerNightValue" Text='0,00 $' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trPropertyTax">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblTaxeHebergement" Text="Taxe d'hébergement (3.5%) : "
                                                    Font-Bold="True"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblTaxeHebergementValue" Text='0,00 $'
                                                    Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trSousTotal" visible="false">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblSousTotal" Text='Sous-total : '
                                                    Font-Bold="True" meta:resourcekey="lblSousTotalResource"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblSousTotalValue" Text='0,00 $' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trFrais">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblFraisReservation"
                                                    Text='Frais de réservation : ' Font-Bold="True"
                                                    meta:resourcekey="lblFraisReservationResource"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblFraisReservationValue" Text='0,00 $'
                                                    Font-Bold="True" meta:resourcekey="lblFraisReservationValueResource"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="tr1">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblSousTotal2" Text='Sous-total : '
                                                    Font-Bold="True" meta:resourcekey="lblSousTotalResource"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblSousTotalValue2" Text='0,00 $' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trSolde" visible="false">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblSolde" Text='Solde : '
                                                    Font-Bold="True" meta:resourcekey="lblSolde"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblSoldeValue" Text='0,00 $' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trTPS">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblTPS" Text="TPS (5%) : " Font-Bold="True"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblTPSValue" Text='0,00 $'
                                                    Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trTVQ">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblTVQ" Text="TVQ (9.975%) : "
                                                    Font-Bold="True"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblTVQValue" Text='0,00 $'
                                                    Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trTotal" visible="false">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblTotalR" Text='Total : ' Font-Bold="True"
                                                    meta:resourcekey="lblTotalResource2"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblTotalValue" Text='0,00 $' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr runat="server" id="trTotal2">
                                            <td align="right">
                                                <asp:Label runat="server" ID="lblTotal2" Text='Total : ' Font-Bold="True"
                                                    meta:resourcekey="lblTotalResource2"></asp:Label>
                                            </td>
                                            <td align="right" class="priceValue">
                                                <asp:Label runat="server" ID="lblTotalValue2" Text='0,00$' Font-Bold="True"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td colspan="2" align="center">
                                                <br />
                                                <asp:Button runat="server" SkinID="Menu" ID="btnAnnuler" Text="ANNULER"
                                                    CausesValidation="False" meta:resourcekey="btnAnnulerResource1" />
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                                <asp:ValidationSummary runat="server" ID="valMain" ShowMessageBox="True"
                                    ShowSummary="False"
                                    HeaderText="Veuillez remplir les champs suivants :" ValidationGroup="Paiement"
                                    meta:resourcekey="valMainResource1" />
                            </td>
                        </tr>
                    </table>
                </td>
                <td width="1px" valign="top">
                    <table class="formTable">
                        <tr>
                            <td align="center">
                                <asp:Label runat="server" ID="lblTitre" SkinID="Titre" Text="PAIEMENT"
                                    meta:resourcekey="lblTitreResource1"></asp:Label>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div style="background-color: white; padding: 5px" class="roundCornerWithShadow">
                                    <table cellpadding="1" cellspacing="1" class="formInputTable">
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblPrenom" Text="Prénom : " Font-Bold="True"
                                                    Width="200px" meta:resourcekey="lblPrenomResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtPrenom" ControlToValidate="txtNom"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtPrenomResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtPrenom" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtPrenomResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblNom" Text="Nom : " Font-Bold="True"
                                                    meta:resourcekey="lblNomResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtNom" ControlToValidate="txtNom"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtNomResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtNom" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtNomResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblAdresse" Text="Adresse : " Font-Bold="True"
                                                    meta:resourcekey="lblAdresseResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtAdresse" ControlToValidate="txtAdresse"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtAdresseResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtAdresse" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtAdresseResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblVille" Text="Ville : " Font-Bold="True"
                                                    meta:resourcekey="lblVilleResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtVille" ControlToValidate="txtVille"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtVilleResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtVille" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtVilleResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblCodePostal" Text="Code postal : "
                                                    Font-Bold="True" meta:resourcekey="lblCodePostalResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtCodePostal" ControlToValidate="txtCodePostal"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtCodePostalResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtCodePostal" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtCodePostalResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblTelephone" Text="Téléphone : "
                                                    Font-Bold="True" meta:resourcekey="lblTelephoneResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtTel" ControlToValidate="txtTel"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtTelResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtTel" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtTelResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td valign="top">
                                                <asp:Label runat="server" ID="lblTelecopieur" Text="Télécopieur : "
                                                    Font-Bold="True" meta:resourcekey="lblTelecopieurResource1"></asp:Label>
                                                <br />
                                                <asp:Label runat="server" ID="lblFacultatiftxtFax" Text="(facultatif)"
                                                    meta:resourcekey="lblFacultatiftxtFaxResource1"></asp:Label>
                                            </td>
                                            <td valign="top">
                                                <asp:TextBox ID="txtFax" runat="server" MaxLength="200" Width="300px"
                                                    meta:resourcekey="txtFaxResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblCourriel" Text="Courriel : " Font-Bold="True"
                                                    meta:resourcekey="lblCourrielResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtEmail" ControlToValidate="txtEmail"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtEmailResource1"></asp:RequiredFieldValidator>
                                                <asp:RegularExpressionValidator ID="regCourriel" runat="server" ErrorMessage="Courriel (EX : moncouriel@moncouriel.com)"
                                                    ControlToValidate="txtEmail" Display="None"
                                                    ValidationExpression="\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*"
                                                    ValidationGroup="Paiement" meta:resourcekey="regCourrielResource1"></asp:RegularExpressionValidator>
                                                <asp:TextBox ID="txtEmail" runat="server" MaxLength="200" Width="300px"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtEmailResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td valign="top">
                                                <asp:Label runat="server" ID="lblCommentaire" Text="Commentaire : "
                                                    Font-Bold="True" meta:resourcekey="lblCommentaireResource1"></asp:Label>
                                                <br />
                                                <asp:Label runat="server" ID="lblFacultatiftxtCommentaire" Text="(facultatif)"
                                                    meta:resourcekey="lblFacultatiftxtCommentaireResource1"></asp:Label>
                                            </td>
                                            <td valign="top">
                                                <asp:TextBox ID="txtCommentaire" runat="server" MaxLength="200" Width="300px"
                                                    TextMode="MultiLine" Height="70px" meta:resourcekey="txtCommentaireResource2"></asp:TextBox>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td></td>
                                            <td>
                                                <img src="images/visa_mastercard.png" alt="Visa / Mastercard" height="50px" />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td valign="top">
                                                <asp:Label runat="server" ID="lblNumeroCarte"
                                                    Text="Numéro de carte de crédit : " Font-Bold="True"
                                                    meta:resourcekey="lblNumeroCarteResource1"></asp:Label>
                                            </td>
                                            <td valign="top">
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtCarte" ControlToValidate="txtNumeroCarte"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtCarteResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtNumeroCarte" runat="server" MaxLength="16" Width="300px"
                                                    AutoCompleteType="Disabled" ValidationGroup="Paiement"
                                                    meta:resourcekey="txtNumeroCarteResource1"></asp:TextBox>
                                                <br />
                                                <asp:Label runat="server" ID="lblExCarte" Text="(16 chiffres sans espaces)"
                                                    meta:resourcekey="lblExCarteResource1"></asp:Label>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <asp:Label runat="server" ID="lblDateExpiration" Text="Date d'expiration : "
                                                    Font-Bold="True" meta:resourcekey="lblDateExpirationResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtMois" ControlToValidate="txtMois"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtMoisResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtMois" runat="server" MaxLength="2"
                                                    Style="text-align: center" Width="50px" AutoCompleteType="Disabled"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtMoisResource2"></asp:TextBox>
                                                <% If LireCookie("Langue", "FR").ToUpper = "FR" Then%>
                                                (MM)
                                                <% Else%>
                                                (MM)
                                                <% End If%>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtAnnee" ControlToValidate="txtAnnee"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtAnneeResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtAnnee" runat="server" MaxLength="2"
                                                    Style="text-align: center" Width="50px" AutoCompleteType="Disabled"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtAnneeResource2"></asp:TextBox>
                                                <% If LireCookie("Langue", "FR").ToUpper = "FR" Then%>
                                                (AA)
                                                <% Else%>
                                                (YY)
                                                <% End If%>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td >
                                                <asp:Label runat="server" ID="lblCodeSecurite" Text="Code de sécurité : "
                                                    Font-Bold="True" meta:resourcekey="lblCodeSecuriteResource1"></asp:Label>
                                            </td>
                                            <td>
                                                <asp:RequiredFieldValidator runat="server" ID="reqtxtCode" ControlToValidate="txtCode"
                                                    Display="None" ValidationGroup="Paiement"
                                                    meta:resourcekey="reqtxtCodeResource1"></asp:RequiredFieldValidator>
                                                <asp:TextBox ID="txtCode" runat="server" MaxLength="3" Width="50px"
                                                    Style="text-align: center" AutoCompleteType="Disabled"
                                                    ValidationGroup="Paiement" meta:resourcekey="txtCodeResource2"></asp:TextBox>
                                                <% If LireCookie("Langue", "FR").ToUpper = "FR" Then%>
                                                (3 chiffres à l'endos de la carte)
                                                <% Else%>
                                                (3 digits on the back of the card)
                                                <% End If%>
                                            </td>
                                        </tr>
                                        <tr id="trButtons">
                                            <td colspan="2" align="center">
                                                <br />
                                                <asp:Button runat="server" SkinID="Menu" ID="btnPayer" Text="PAYER MAINTENANT"
                                                    OnClientClick="javascript:ValidatePage();"
                                                    meta:resourcekey="btnPayerResource1" />
                                                <script type="text/javascript">
                                                    function ValidatePage() {
                                                        if (typeof (Page_ClientValidate) == 'function') {
                                                            Page_ClientValidate();
                                                        }

                                                        if (Page_IsValid) {
                                                            document.getElementById('trButtons').style.display = 'none'; document.getElementById('trWait').style.display = '';
                                                        }
                                                    }
                                                </script>
                                            </td>
                                        </tr>
                                        <tr id="trWait" style="display: none">
                                            <td colspan="2" align="center">
                                                <br />
                                                <table style="background-color: white" class="roundCorner">
                                                    <tr>
                                                        <td style="padding: 10px">
                                                            <asp:Label runat="server" ID="lblVerification" SkinID="TitreSection"
                                                                Text="Paiement en cours, veuillez patienter..." Font-Bold="True"
                                                                Font-Underline="False" meta:resourcekey="lblVerificationResource1"></asp:Label>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </div>
</asp:Content>
*/